/* ==========================================================================
   RODA KENCANA — Logika Interaktif Multipage & Sistem Bahasa (ID / EN)
   Murni Vanilla JavaScript (tanpa framework / tanpa bundler)
   ========================================================================== */

(function () {
  'use strict';

  const LANG_KEY = 'roda_kencana_lang';
  const SUPPORTED_LANGS = ['id', 'en'];
  const BASE_PREFIX = document.body.dataset.base || '';
  const PAGE_ID = document.body.dataset.page || 'home';

  function getSavedLang() {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      return SUPPORTED_LANGS.includes(saved) ? saved : 'id';
    } catch {
      return 'id';
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }
  }

  function formatRupiah(amount, lang) {
    const locale = lang === 'en' ? 'en-US' : 'id-ID';
    const num = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(amount);
    return `Rp ${num}`;
  }

  function buildWaUrl(message) {
    const phone = window.RK_CONFIG.whatsappNumber;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function lookup(obj, path) {
    return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
  }

  function resolveAsset(path) {
    if (!path) return '';
    if (path.startsWith('http://') || path.startsWith('https://')) return path;
    return `${BASE_PREFIX}${path}`;
  }

  function detailUrl(carId) {
    const folder = BASE_PREFIX ? '' : 'pages/';
    return `${folder}detail.html?id=${encodeURIComponent(carId)}`;
  }

  let currentLang = getSavedLang();
  let catalogState = {
    category: 'Semua',
    city: 'Semua',
    sort: 'rec',
  };
  let activeDetailId = window.RK_FLEET[0].id;

  function getUrlCarId() {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('id');
    const found = window.RK_FLEET.find((car) => car.id === requested);
    return found ? found.id : window.RK_FLEET[0].id;
  }

  function applyStaticTranslations(lang) {
    const dict = window.RK_TRANSLATIONS[lang];
    document.documentElement.lang = lang;

    const pageDict = dict[PAGE_ID];
    if (pageDict && pageDict.metaTitle) {
      document.title = pageDict.metaTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && pageDict.metaDesc) {
        metaDesc.setAttribute('content', pageDict.metaDesc);
      }
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', pageDict.metaTitle);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc && pageDict.metaDesc) ogDesc.setAttribute('content', pageDict.metaDesc);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = lookup(dict, el.getAttribute('data-i18n'));
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = lookup(dict, el.getAttribute('data-i18n-placeholder'));
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const val = lookup(dict, el.getAttribute('data-i18n-aria'));
      if (typeof val === 'string') {
        el.setAttribute('aria-label', val);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const val = lookup(dict, el.getAttribute('data-i18n-alt'));
      if (typeof val === 'string') {
        el.setAttribute('alt', val);
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-address]').forEach((el) => {
      el.textContent = lang === 'en' ? window.RK_CONFIG.addressEn : window.RK_CONFIG.addressId;
    });

    const waGreeting =
      lang === 'en'
        ? 'Hello Roda Kencana, I would like to ask about car rental availability.'
        : 'Halo Roda Kencana, saya ingin menanyakan ketersediaan sewa mobil.';
    document.querySelectorAll('[data-wa-link]').forEach((link) => {
      link.setAttribute('href', buildWaUrl(waGreeting));
    });
  }

  function createCarCardHtml(car, lang) {
    const dict = window.RK_TRANSLATIONS[lang];
    return `
      <article class="car-card">
        <a href="${detailUrl(car.id)}" class="car-card-media" aria-label="${car.name}">
          <img src="${resolveAsset(car.image)}" alt="${car.alt[lang]}" loading="lazy" />
        </a>
        <div class="car-card-body">
          <div class="car-card-meta">
            <span>${car.label[lang]}</span>
            <span>${car.year}</span>
          </div>
          <h3 class="car-card-title">${car.name}</h3>
          <p class="car-card-specs">${car.transmission[lang]} · ${car.seats} ${dict.common.seats} · ${car.luggage} ${dict.common.luggage} · ${car.fuel[lang]}</p>
          <div class="car-card-footer">
            <div class="car-price">
              ${formatRupiah(car.priceDay, lang)}
              <span class="car-price-unit">${dict.common.currencyPerDay} · ${dict.common.selfDrive}</span>
            </div>
            <a href="${detailUrl(car.id)}" class="btn btn--dark btn--sm">${dict.common.viewDetail}</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderHome(lang) {
    const dict = window.RK_TRANSLATIONS[lang].home;
    const fleetWrap = document.getElementById('home-fleet-grid');
    if (fleetWrap) {
      fleetWrap.innerHTML = window.RK_FLEET.slice(0, 3)
        .map((car) => createCarCardHtml(car, lang))
        .join('');
    }
    const whyWrap = document.getElementById('home-why-list');
    if (whyWrap) {
      whyWrap.innerHTML = dict.whyItems
        .map(
          (item) => `
          <div class="ruled-item">
            <div class="ruled-num">${item.num}.</div>
            <div>
              <h3>${item.title}</h3>
              <p>${item.body}</p>
            </div>
          </div>`
        )
        .join('');
    }
  }

  function renderAbout(lang) {
    const dict = window.RK_TRANSLATIONS[lang].about;
    const valuesWrap = document.getElementById('about-values-list');
    if (valuesWrap) {
      valuesWrap.innerHTML = dict.values
        .map(
          (item) => `
          <div class="ruled-item">
            <div class="ruled-num">${item.num}.</div>
            <div>
              <h3>${item.title}</h3>
              <p>${item.body}</p>
            </div>
          </div>`
        )
        .join('');
    }
  }

  function renderCatalog(lang) {
    const dict = window.RK_TRANSLATIONS[lang];
    const catsWrap = document.getElementById('catalog-tabs');
    const categories = ['Semua', 'City Car', 'MPV', 'SUV', 'Sedan', 'Listrik'];
    if (catsWrap) {
      catsWrap.innerHTML = categories
        .map((cat) => {
          const isActive = catalogState.category === cat;
          return `<button type="button" class="filter-tab${isActive ? ' is-active' : ''}" data-cat="${cat}" aria-pressed="${isActive}">${dict.catalog.catLabels[cat]}</button>`;
        })
        .join('');
      catsWrap.querySelectorAll('[data-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          catalogState.category = btn.getAttribute('data-cat');
          renderCatalog(currentLang);
        });
      });
    }

    const citySel = document.getElementById('catalog-city');
    if (citySel) {
      citySel.innerHTML =
        `<option value="Semua">${dict.common.allCities}</option>` +
        window.RK_CONFIG.cities
          .map((c) => `<option value="${c}"${catalogState.city === c ? ' selected' : ''}>${c}</option>`)
          .join('');
    }

    const sortSel = document.getElementById('catalog-sort');
    if (sortSel) {
      sortSel.innerHTML = `
        <option value="rec"${catalogState.sort === 'rec' ? ' selected' : ''}>${dict.catalog.sortRec}</option>
        <option value="low"${catalogState.sort === 'low' ? ' selected' : ''}>${dict.catalog.sortLow}</option>
        <option value="high"${catalogState.sort === 'high' ? ' selected' : ''}>${dict.catalog.sortHigh}</option>
        <option value="seats"${catalogState.sort === 'seats' ? ' selected' : ''}>${dict.catalog.sortSeats}</option>
      `;
    }

    const filtered = window.RK_FLEET.filter((car) => {
      const okCat = catalogState.category === 'Semua' || car.category === catalogState.category;
      const okCity = catalogState.city === 'Semua' || car.cities.includes(catalogState.city);
      return okCat && okCity;
    }).sort((a, b) => {
      if (catalogState.sort === 'low') return a.priceDay - b.priceDay;
      if (catalogState.sort === 'high') return b.priceDay - a.priceDay;
      if (catalogState.sort === 'seats') return b.seats - a.seats;
      return 0;
    });

    const countEl = document.getElementById('catalog-count');
    if (countEl) {
      countEl.textContent = `${dict.catalog.showingPrefix} ${filtered.length} ${dict.catalog.showingSuffix}`;
    }

    const gridWrap = document.getElementById('catalog-grid');
    if (gridWrap) {
      if (filtered.length === 0) {
        gridWrap.innerHTML = `
          <div style="grid-column:1/-1; border:1px solid var(--rule); background:var(--surface); padding:3rem 1.5rem; text-align:center;">
            <h2 class="display-md">${dict.catalog.emptyTitle}</h2>
            <p class="lead" style="margin:0.75rem auto 1.5rem;">${dict.catalog.emptyBody}</p>
            <button type="button" class="btn btn--dark" id="catalog-reset-btn">${dict.catalog.resetBtn}</button>
          </div>`;
        const resetBtn = document.getElementById('catalog-reset-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            catalogState = { category: 'Semua', city: 'Semua', sort: 'rec' };
            renderCatalog(currentLang);
          });
        }
      } else {
        gridWrap.innerHTML = filtered.map((car) => createCarCardHtml(car, lang)).join('');
      }
    }
  }

  function updateDetailEstimate() {
    const car = window.RK_FLEET.find((item) => item.id === activeDetailId) || window.RK_FLEET[0];
    const daysInput = document.getElementById('detail-days');
    const serviceSel = document.getElementById('detail-service');
    const days = Math.max(1, parseInt((daysInput && daysInput.value) || '1', 10) || 1);
    const withDriver = serviceSel && serviceSel.value === 'driver';
    const base = car.priceDay * days;
    const driver = withDriver ? car.driverFee * days : 0;
    const total = base + driver;

    const baseEl = document.getElementById('est-base-val');
    const driverRow = document.getElementById('est-driver-row');
    const driverEl = document.getElementById('est-driver-val');
    const depEl = document.getElementById('est-deposit-val');
    const totalEl = document.getElementById('est-total-val');
    const waBtn = document.getElementById('detail-wa-btn');

    if (baseEl) baseEl.textContent = formatRupiah(base, currentLang);
    if (driverRow) driverRow.style.display = withDriver ? 'flex' : 'none';
    if (driverEl) driverEl.textContent = formatRupiah(driver, currentLang);
    if (depEl) depEl.textContent = formatRupiah(car.deposit, currentLang);
    if (totalEl) totalEl.textContent = formatRupiah(total, currentLang);

    if (waBtn) {
      const cityEl = document.getElementById('detail-city');
      const city = cityEl ? cityEl.value : car.cities[0];
      const msg =
        currentLang === 'en'
          ? `Hello Roda Kencana, I would like to confirm availability for ${car.name} in ${city} (${days} day(s), ${withDriver ? 'with chauffeur' : 'self-drive'}). Estimate: ${formatRupiah(total, 'en')}.`
          : `Halo Roda Kencana, saya ingin konfirmasi ketersediaan ${car.name} di ${city} (${days} hari, ${withDriver ? 'dengan sopir' : 'lepas kunci'}). Estimasi: ${formatRupiah(total, 'id')}.`;
      waBtn.setAttribute('href', buildWaUrl(msg));
    }
  }

  function renderDetail(lang) {
    const dict = window.RK_TRANSLATIONS[lang];
    const car = window.RK_FLEET.find((item) => item.id === activeDetailId) || window.RK_FLEET[0];

    const switcher = document.getElementById('detail-unit-strip');
    if (switcher) {
      switcher.innerHTML = window.RK_FLEET.map(
        (item) => `<button type="button" class="car-chip-btn${item.id === car.id ? ' is-active' : ''}" data-unit="${item.id}">${item.name}</button>`
      ).join('');
      switcher.querySelectorAll('[data-unit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeDetailId = btn.getAttribute('data-unit');
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', `detail.html?id=${encodeURIComponent(activeDetailId)}`);
          }
          renderDetail(currentLang);
        });
      });
    }

    const imgEl = document.getElementById('detail-image');
    if (imgEl) {
      imgEl.setAttribute('src', resolveAsset(car.image));
      imgEl.setAttribute('alt', car.alt[lang]);
    }
    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    set('detail-crumb-name', car.name);
    set('detail-label', `${car.label[lang]} · ${car.year}`);
    set('detail-title', car.name);
    set('detail-summary', car.summary[lang]);
    set('detail-spec-trans', car.transmission[lang]);
    set('detail-spec-cap', `${car.seats} ${dict.common.seats} / ${car.luggage} ${dict.common.luggage}`);
    set('detail-spec-engine', car.engine[lang]);
    set('detail-spec-fuel', car.fuel[lang]);
    set('detail-rate-day', `${formatRupiah(car.priceDay, lang)} ${dict.common.currencyPerDay}`);

    const featWrap = document.getElementById('detail-features');
    if (featWrap) {
      featWrap.innerHTML = car.features[lang].map((f) => `<li>${f}</li>`).join('');
    }

    const citySel = document.getElementById('detail-city');
    if (citySel) {
      const prev = citySel.value;
      citySel.innerHTML = car.cities
        .map((c) => `<option value="${c}"${c === prev ? ' selected' : ''}>${c}</option>`)
        .join('');
    }

    const serviceSel = document.getElementById('detail-service');
    if (serviceSel) {
      const prevSvc = serviceSel.value || 'self';
      serviceSel.innerHTML = `
        <option value="self"${prevSvc === 'self' ? ' selected' : ''}>${dict.common.selfDrive}</option>
        <option value="driver"${prevSvc === 'driver' ? ' selected' : ''}>${dict.common.withDriver} (+${formatRupiah(car.driverFee, lang)})</option>
      `;
    }

    updateDetailEstimate();
  }

  function renderPackages(lang) {
    const dict = window.RK_TRANSLATIONS[lang].packages;
    const grid = document.getElementById('packages-grid');
    if (grid) {
      grid.innerHTML = dict.items
        .map((pkg, idx) => {
          const featured = idx === 1;
          const href = idx === 0 ? 'katalog.html' : 'syarat.html#kontak';
          return `
            <article class="package-card${featured ? ' package-card--featured' : ''}">
              <span class="meta-label">${pkg.code}${featured ? ' · ' + dict.featuredTag : ''}</span>
              <h2 class="display-md" style="margin-top:0.5rem;">${pkg.title}</h2>
              <div class="package-price">${pkg.price}</div>
              <div class="meta-label" style="margin-top:0.2rem;">${pkg.unit}</div>
              <p class="package-desc">${pkg.desc}</p>
              <ul class="package-list">
                ${pkg.list.map((line) => `<li>— ${line}</li>`).join('')}
              </ul>
              <a href="${href}" class="btn ${featured ? 'btn--rose' : 'btn--dark'}">${pkg.cta}</a>
            </article>
          `;
        })
        .join('');
    }

    const headRow = document.getElementById('packages-table-head');
    if (headRow) {
      headRow.innerHTML = `<tr>${dict.tableHeaders.map((h) => `<th>${h}</th>`).join('')}</tr>`;
    }
    const bodyWrap = document.getElementById('packages-table-body');
    if (bodyWrap) {
      bodyWrap.innerHTML = dict.tableRows
        .map((row) => `<tr>${row.map((cell, i) => `<td>${i === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}</tr>`)
        .join('');
    }
  }

  function renderTerms(lang) {
    const dict = window.RK_TRANSLATIONS[lang].terms;
    const reqsWrap = document.getElementById('terms-req-list');
    if (reqsWrap) {
      reqsWrap.innerHTML = dict.reqs
        .map(
          (item) => `
          <div class="ruled-item">
            <div class="ruled-num">${item.num}.</div>
            <div>
              <h3>${item.title}</h3>
              <p>${item.body}</p>
            </div>
          </div>`
        )
        .join('');
    }

    const faqWrap = document.getElementById('terms-faq-list');
    if (faqWrap) {
      faqWrap.innerHTML = dict.faqs
        .map(
          (faq, idx) => `
          <div class="accordion-item${idx === 0 ? ' is-open' : ''}">
            <button type="button" class="accordion-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
              <span>${faq.q}</span>
              <span class="accordion-icon" aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
            </button>
            <div class="accordion-panel">${faq.a}</div>
          </div>`
        )
        .join('');

      faqWrap.querySelectorAll('.accordion-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = btn.closest('.accordion-item');
          const willOpen = !item.classList.contains('is-open');
          item.classList.toggle('is-open', willOpen);
          btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
          btn.querySelector('.accordion-icon').textContent = willOpen ? '−' : '+';
        });
      });
    }
  }

  function renderPage(lang) {
    applyStaticTranslations(lang);
    if (PAGE_ID === 'home') renderHome(lang);
    if (PAGE_ID === 'about') renderAbout(lang);
    if (PAGE_ID === 'catalog') renderCatalog(lang);
    if (PAGE_ID === 'detail') renderDetail(lang);
    if (PAGE_ID === 'packages') renderPackages(lang);
    if (PAGE_ID === 'terms') renderTerms(lang);
  }

  function initEvents() {
    // Pengalih Bahasa ID / EN
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang-btn');
        if (SUPPORTED_LANGS.includes(nextLang) && nextLang !== currentLang) {
          currentLang = nextLang;
          saveLang(currentLang);
          renderPage(currentLang);
        }
      });
    });

    // Mobile Menu
    const toggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('nav-mobile');
    if (toggle && mobileNav) {
      toggle.addEventListener('click', () => {
        const open = mobileNav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    // Back to top
    const btt = document.getElementById('back-to-top');
    if (btt) {
      window.addEventListener(
        'scroll',
        () => {
          btt.classList.toggle('is-visible', window.scrollY > 360);
        },
        { passive: true }
      );
      btt.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Filter Catalog
    const citySel = document.getElementById('catalog-city');
    if (citySel) {
      citySel.addEventListener('change', (e) => {
        catalogState.city = e.target.value;
        renderCatalog(currentLang);
      });
    }
    const sortSel = document.getElementById('catalog-sort');
    if (sortSel) {
      sortSel.addEventListener('change', (e) => {
        catalogState.sort = e.target.value;
        renderCatalog(currentLang);
      });
    }

    // Detail Calculator Events
    ['detail-days', 'detail-service', 'detail-city'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', updateDetailEstimate);
        el.addEventListener('change', updateDetailEstimate);
      }
    });

    const detailForm = document.getElementById('detail-demo-form');
    if (detailForm) {
      detailForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const dict = window.RK_TRANSLATIONS[currentLang].detail;
        const name = (document.getElementById('detail-name').value || '').trim();
        const phone = (document.getElementById('detail-phone').value || '').trim();
        const days = parseInt(document.getElementById('detail-days').value || '0', 10);
        const feedback = document.getElementById('detail-feedback');

        if (!name) {
          feedback.className = 'form-feedback form-feedback--error';
          feedback.textContent = dict.errName;
          return;
        }
        if (phone.replace(/\D/g, '').length < 9) {
          feedback.className = 'form-feedback form-feedback--error';
          feedback.textContent = dict.errPhone;
          return;
        }
        if (isNaN(days) || days < 1) {
          feedback.className = 'form-feedback form-feedback--error';
          feedback.textContent = dict.errDays;
          return;
        }
        feedback.className = 'form-feedback form-feedback--success';
        feedback.innerHTML = `<strong>${dict.successTitle}</strong><br>${dict.successBody}`;
      });
    }

    // Inquiry Form (Terms / Contact)
    const inquiryForm = document.getElementById('terms-inquiry-form');
    if (inquiryForm) {
      inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const dict = window.RK_TRANSLATIONS[currentLang].terms;
        const name = (document.getElementById('inq-name').value || '').trim();
        const email = (document.getElementById('inq-email').value || '').trim();
        const msg = (document.getElementById('inq-msg').value || '').trim();
        const fb = document.getElementById('inq-feedback');
        if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !msg) {
          fb.className = 'form-feedback form-feedback--error';
          fb.textContent = dict.inquiryErr;
          return;
        }
        fb.className = 'form-feedback form-feedback--success';
        fb.textContent = dict.inquiryOk;
        inquiryForm.reset();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (PAGE_ID === 'detail') {
      activeDetailId = getUrlCarId();
    }
    initEvents();
    renderPage(currentLang);
  });
})();
