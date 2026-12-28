/**
 * Sorai Pesisir & Kopi — Single-Page Proficient Interactive Components
 * Sticky Nav & Scrollspy, Smooth Scroll, Mobile Menu, Menu Filter,
 * Gallery Lightbox, Testimonial Slider, FAQ Accordion, Validated Contact Form
 */
(function (global) {
  'use strict';

  function getLang() {
    return global.SoraiI18n ? global.SoraiI18n.getLang() : 'id';
  }

  /* 1. Sticky Navigation, Active Scrollspy, Back-to-Top & Mobile Drawer */
  function initNavigation() {
    var header = document.querySelector('.site-header');
    var backToTopBtn = document.querySelector('.float-top');
    var navLinks = document.querySelectorAll('.primary-nav .nav-link[href^="#"]');
    var sections = [];

    for (var i = 0; i < navLinks.length; i++) {
      var id = navLinks[i].getAttribute('href').slice(1);
      var sec = document.getElementById(id);
      if (sec) sections.push({ id: id, el: sec, link: navLinks[i] });
    }

    function updateScrollState() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 16);
      if (backToTopBtn) backToTopBtn.classList.toggle('is-visible', y > 360);

      var scrollPos = y + 140;
      var activeId = sections.length ? sections[0].id : '';
      for (var s = 0; s < sections.length; s++) {
        if (sections[s].el.offsetTop <= scrollPos) {
          activeId = sections[s].id;
        }
      }
      for (var k = 0; k < sections.length; k++) {
        sections[k].link.classList.toggle('is-active', sections[k].id === activeId);
      }
    }

    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var drawer = document.getElementById('mobileDrawer');
    var openBtn = document.getElementById('mobileMenuOpen');
    var closeBtn = document.getElementById('mobileMenuClose');
    var backdrop = drawer ? drawer.querySelector('.mobile-drawer-backdrop') : null;
    var mobileLinks = drawer ? drawer.querySelectorAll('.mobile-nav-link') : [];

    function openDrawer() {
      if (!drawer) return;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    for (var m = 0; m < mobileLinks.length; m++) {
      mobileLinks[m].addEventListener('click', closeDrawer);
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* 2. Scroll Reveal Observer */
  function initScrollReveal() {
    var items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < items.length; i++) items[i].classList.add('is-revealed');
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-revealed');
          observer.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    for (var j = 0; j < items.length; j++) observer.observe(items[j]);
  }

  /* 3. Menu Filter Tabs (#menu) */
  function initMenuFilter() {
    var btns = document.querySelectorAll('[data-menu-filter]');
    var items = document.querySelectorAll('[data-menu-cat]');
    if (!btns.length || !items.length) return;

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var cat = this.getAttribute('data-menu-filter');
        for (var j = 0; j < btns.length; j++) btns[j].classList.remove('is-active');
        this.classList.add('is-active');

        for (var k = 0; k < items.length; k++) {
          var match = cat === 'all' || items[k].getAttribute('data-menu-cat') === cat;
          if (match) {
            items[k].style.display = '';
            items[k].classList.add('is-animating-in');
          } else {
            items[k].style.display = 'none';
            items[k].classList.remove('is-animating-in');
          }
        }
      });
    }
  }

  /* 4. Interactive Lightbox Gallery (#galeri) */
  function initGallery() {
    var grid = document.getElementById('galleryGrid');
    var lightbox = document.getElementById('galleryLightbox');
    if (!grid || !lightbox) return;

    var items = Array.prototype.slice.call(grid.querySelectorAll('.gallery-card'));
    var lbImg = document.getElementById('lightboxImg');
    var lbTitle = document.getElementById('lightboxTitle');
    var lbMeta = document.getElementById('lightboxMeta');
    var lbClose = document.getElementById('lightboxClose');
    var lbPrev = document.getElementById('lightboxPrev');
    var lbNext = document.getElementById('lightboxNext');
    var currentIndex = 0;

    function updateLightbox() {
      var active = items[currentIndex];
      if (!active) return;
      var img = active.querySelector('img');
      var titleNode = active.querySelector('[data-gallery-title]');
      var metaNode = active.querySelector('[data-gallery-meta]');
      if (lbImg && img) {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
      }
      if (lbTitle && titleNode) lbTitle.textContent = titleNode.textContent;
      if (lbMeta && metaNode) lbMeta.textContent = metaNode.textContent;
    }

    function openLightbox(idx) {
      currentIndex = idx;
      updateLightbox();
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    function stepLightbox(delta) {
      currentIndex = (currentIndex + delta + items.length) % items.length;
      updateLightbox();
    }

    for (var i = 0; i < items.length; i++) {
      (function (idx) {
        items[idx].addEventListener('click', function () {
          openLightbox(idx);
        });
      })(i);
    }

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { stepLightbox(-1); });
    if (lbNext) lbNext.addEventListener('click', function () { stepLightbox(1); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });

    document.addEventListener('sorai:langchange', function () {
      if (lightbox.classList.contains('is-open')) updateLightbox();
    });
  }

  /* 5. Interactive Testimonial Slider (#testimoni) */
  function initTestimonialSlider() {
    var shell = document.getElementById('testimonialSlider');
    if (!shell) return;

    var track = shell.querySelector('.slider-track');
    var slides = shell.querySelectorAll('.slider-slide');
    var dots = shell.querySelectorAll('.slider-dot');
    var prevBtn = document.getElementById('sliderPrev');
    var nextBtn = document.getElementById('sliderNext');
    var index = 0;

    function goTo(newIdx) {
      index = (newIdx + slides.length) % slides.length;
      if (track) track.style.transform = 'translateX(-' + (index * 100) + '%)';
      for (var i = 0; i < dots.length; i++) {
        dots[i].classList.toggle('is-active', i === index);
        dots[i].setAttribute('aria-current', i === index ? 'true' : 'false');
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(index + 1); });

    for (var d = 0; d < dots.length; d++) {
      (function (idx) {
        dots[idx].addEventListener('click', function () { goTo(idx); });
      })(d);
    }
  }

  /* 6. FAQ Accordion (#faq) */
  function initFaq() {
    var acc = document.getElementById('faqAccordion');
    if (!acc) return;

    var items = acc.querySelectorAll('.accordion-item');
    for (var i = 0; i < items.length; i++) {
      (function (item) {
        var btn = item.querySelector('.accordion-trigger');
        if (!btn) return;
        btn.addEventListener('click', function () {
          var isOpen = item.classList.contains('is-open');
          for (var j = 0; j < items.length; j++) {
            items[j].classList.remove('is-open');
            var b = items[j].querySelector('.accordion-trigger');
            if (b) b.setAttribute('aria-expanded', 'false');
          }
          if (!isOpen) {
            item.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      })(items[i]);
    }
  }

  /* 7. Contact Form with Live Input Validation & Verified Status (#kontak) */
  function initContactForm() {
    var form = document.getElementById('soraiContactForm');
    if (!form) return;

    var nameEl = document.getElementById('cfName');
    var contactEl = document.getElementById('cfContact');
    var guestsEl = document.getElementById('cfGuests');
    var dateEl = document.getElementById('cfDate');
    var msgEl = document.getElementById('cfMessage');
    var errName = document.getElementById('errName');
    var errContact = document.getElementById('errContact');
    var errMsg = document.getElementById('errMessage');
    var statusEl = document.getElementById('cfStatus');
    var waTrigger = document.getElementById('cfWaSend');

    function clearErrors() {
      if (errName) errName.textContent = '';
      if (errContact) errContact.textContent = '';
      if (errMsg) errMsg.textContent = '';
      if (nameEl) nameEl.classList.remove('is-invalid');
      if (contactEl) contactEl.classList.remove('is-invalid');
      if (msgEl) msgEl.classList.remove('is-invalid');
    }

    function isValidPhoneOrEmail(val) {
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      var phoneOk = /^[+\d][\d\s-]{7,18}$/.test(val);
      return emailOk || phoneOk;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors();
      var lang = getLang();
      var valid = true;

      var name = nameEl ? nameEl.value.trim() : '';
      var contact = contactEl ? contactEl.value.trim() : '';
      var guests = guestsEl ? guestsEl.value : '4';
      var date = dateEl ? dateEl.value : '';
      var msg = msgEl ? msgEl.value.trim() : '';

      if (name.length < 2) {
        valid = false;
        if (nameEl) nameEl.classList.add('is-invalid');
        if (errName) errName.textContent = lang === 'en' ? 'Please enter at least 2 characters.' : 'Mohon isi nama minimal 2 huruf.';
      }

      if (!isValidPhoneOrEmail(contact)) {
        valid = false;
        if (contactEl) contactEl.classList.add('is-invalid');
        if (errContact) errContact.textContent = lang === 'en' ? 'Enter a valid WhatsApp number or email address.' : 'Masukkan nomor WhatsApp atau alamat email yang valid.';
      }

      if (msg.length < 8) {
        valid = false;
        if (msgEl) msgEl.classList.add('is-invalid');
        if (errMsg) errMsg.textContent = lang === 'en' ? 'Please write a short note (min. 8 characters).' : 'Tuliskan catatan singkat minimal 8 karakter.';
      }

      if (!valid) {
        if (statusEl) {
          statusEl.textContent = lang === 'en'
            ? 'Please check the highlighted fields above.'
            : 'Periksa kembali kolom yang bertanda merah di atas.';
        }
        if (waTrigger) waTrigger.style.display = 'none';
        return;
      }

      if (statusEl) {
        statusEl.textContent = lang === 'en'
          ? 'Input validated! Click below to send directly to Sorai Cipete WhatsApp.'
          : 'Data tervalidasi! Klik tombol di bawah untuk mengirim pesan ke WhatsApp Sorai Cipete.';
      }

      if (waTrigger && global.SoraiI18n) {
        var waBody = lang === 'en'
          ? 'Hello Sorai Cipete,\nName: ' + name + '\nContact: ' + contact + '\nGuests: ' + guests + (date ? '\nDate: ' + date : '') + '\nNotes: ' + msg
          : 'Halo Sorai Cipete,\nNama: ' + name + '\nKontak: ' + contact + '\nJumlah Tamu: ' + guests + ' orang' + (date ? '\nTanggal: ' + date : '') + '\nCatatan: ' + msg;
        waTrigger.href = global.SoraiI18n.buildWhatsAppUrl(waBody);
        waTrigger.style.display = 'inline-flex';
      }
    });
  }

  function init() {
    initNavigation();
    initScrollReveal();
    initMenuFilter();
    initGallery();
    initTestimonialSlider();
    initFaq();
    initContactForm();
  }

  global.SoraiComponents = { init: init };
})(window);
