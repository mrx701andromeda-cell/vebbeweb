/**
 * Bumi Senja — Pure Vanilla JavaScript Interactions (Landing Page Basic)
 * Supports: ID (default) / EN bilingual switch, smooth entry/anchor transitions,
 * scroll-spy active link highlighting, mobile drawer, scroll reveal, back-to-top.
 */
(function () {
  "use strict";

  var LANG_KEY = "bumi_senja_lang";
  var currentLang = "id";

  function getSavedLang() {
    try {
      return localStorage.getItem(LANG_KEY) === "en" ? "en" : "id";
    } catch (_err) {
      return "id";
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (_err) {
      // Ignore storage error
    }
  }

  function resolveKey(dict, keyPath) {
    if (!keyPath) return null;
    var parts = keyPath.split(".");
    var cursor = dict;
    for (var i = 0; i < parts.length; i++) {
      if (cursor && Object.prototype.hasOwnProperty.call(cursor, parts[i])) {
        cursor = cursor[parts[i]];
      } else {
        return null;
      }
    }
    return typeof cursor === "string" ? cursor : null;
  }

  function updateMeta(lang) {
    var dict = window.BUMI_TRANSLATIONS && window.BUMI_TRANSLATIONS[lang];
    if (!dict || !dict.meta) return;

    document.title = dict.meta.title;

    var descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", dict.meta.desc);

    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", dict.meta.title);

    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", dict.meta.desc);

    var twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", dict.meta.title);

    var twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute("content", dict.meta.desc);
  }

  function applyLanguage(lang, animate) {
    var translations = window.BUMI_TRANSLATIONS;
    if (!translations || !translations[lang]) return;

    currentLang = lang;
    var dict = translations[lang];

    function commitDomText() {
      document.documentElement.setAttribute("lang", lang);
      document.documentElement.setAttribute("data-lang", lang);

      var textNodes = document.querySelectorAll("[data-i18n]");
      for (var i = 0; i < textNodes.length; i++) {
        var val = resolveKey(dict, textNodes[i].getAttribute("data-i18n"));
        if (val !== null) textNodes[i].textContent = val;
      }

      var altNodes = document.querySelectorAll("[data-i18n-alt]");
      for (var j = 0; j < altNodes.length; j++) {
        var altVal = resolveKey(dict, altNodes[j].getAttribute("data-i18n-alt"));
        if (altVal !== null) altNodes[j].setAttribute("alt", altVal);
      }

      var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
      for (var k = 0; k < ariaNodes.length; k++) {
        var ariaVal = resolveKey(dict, ariaNodes[k].getAttribute("data-i18n-aria"));
        if (ariaVal !== null) ariaNodes[k].setAttribute("aria-label", ariaVal);
      }

      var titleNodes = document.querySelectorAll("[data-i18n-title]");
      for (var m = 0; m < titleNodes.length; m++) {
        var titleVal = resolveKey(dict, titleNodes[m].getAttribute("data-i18n-title"));
        if (titleVal !== null) titleNodes[m].setAttribute("title", titleVal);
      }

      var langBtns = document.querySelectorAll("[data-set-lang]");
      for (var b = 0; b < langBtns.length; b++) {
        langBtns[b].setAttribute(
          "aria-pressed",
          langBtns[b].getAttribute("data-set-lang") === lang ? "true" : "false"
        );
      }

      updateMeta(lang);
    }

    var prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (animate && !prefersReduced) {
      document.documentElement.classList.add("is-switching-lang");
      window.setTimeout(function () {
        commitDomText();
        document.documentElement.classList.remove("is-switching-lang");
      }, 130);
    } else {
      commitDomText();
    }
  }

  function initLanguageSwitcher() {
    applyLanguage(getSavedLang(), false);

    var btns = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        var nextLang = this.getAttribute("data-set-lang");
        if (nextLang && nextLang !== currentLang) {
          saveLang(nextLang);
          applyLanguage(nextLang, true);
        }
      });
    }
  }

  function initEntryTransition() {
    requestAnimationFrame(function () {
      document.documentElement.classList.remove("is-entering");
    });
  }

  function initAnchorNavigation() {
    var navLinks = document.querySelectorAll('.desktop-nav a[href^="#"], .mobile-nav-list a[href^="#"]');

    function setActiveSection(sectionId) {
      for (var i = 0; i < navLinks.length; i++) {
        var match = navLinks[i].getAttribute("href") === "#" + sectionId;
        navLinks[i].classList.toggle("is-active", match);
        if (match) navLinks[i].setAttribute("aria-current", "location");
        else navLinks[i].removeAttribute("aria-current");
      }
    }

    var allAnchors = document.querySelectorAll('a[href^="#"]');
    for (var i = 0; i < allAnchors.length; i++) {
      allAnchors[i].addEventListener("click", function (event) {
        var href = this.getAttribute("href");
        if (!href || href === "#") return;
        var target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        document.dispatchEvent(new CustomEvent("bumisenja:closedrawer"));

        var header = document.querySelector(".site-header");
        var offset = header ? header.offsetHeight + 8 : 78;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        var prefersReduced =
          window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        window.scrollTo({
          top: Math.max(0, top),
          behavior: prefersReduced ? "auto" : "smooth"
        });

        setActiveSection(target.id);

        if (!prefersReduced) {
          target.classList.remove("is-anchor-arrived");
          void target.offsetWidth;
          target.classList.add("is-anchor-arrived");
        }
      });
    }

    var trackedSections = document.querySelectorAll("main section[id]");
    if ("IntersectionObserver" in window && trackedSections.length) {
      var spy = new IntersectionObserver(
        function (entries) {
          for (var j = 0; j < entries.length; j++) {
            if (entries[j].isIntersecting) {
              setActiveSection(entries[j].target.id);
            }
          }
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );

      for (var k = 0; k < trackedSections.length; k++) {
        spy.observe(trackedSections[k]);
      }
    }
  }

  function initScrollChrome() {
    var header = document.querySelector(".site-header");
    var backToTop = document.querySelector(".back-to-top");

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 12);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 320);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        var prefersReduced =
          window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      });
    }
  }

  function initMobileDrawer() {
    var openBtn = document.querySelector("[data-mobile-open]");
    var closeBtn = document.querySelector("[data-mobile-close]");
    var drawer = document.querySelector(".mobile-drawer");
    var backdrop = document.querySelector(".mobile-drawer-backdrop");
    if (!openBtn || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      if (!drawer.classList.contains("is-open")) return;
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    openBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
    document.addEventListener("bumisenja:closedrawer", closeDrawer);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
        openBtn.focus();
      }
    });
  }

  function initScrollReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length || !("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("js-ready");

    var vh = window.innerHeight || 800;
    for (var i = 0; i < items.length; i++) {
      var rect = items[i].getBoundingClientRect();
      if (rect.top > vh * 0.92) items[i].classList.add("reveal-pending");
      else items[i].classList.add("is-visible");
    }

    var observer = new IntersectionObserver(
      function (entries) {
        for (var j = 0; j < entries.length; j++) {
          if (entries[j].isIntersecting) {
            entries[j].target.classList.remove("reveal-pending");
            entries[j].target.classList.add("is-visible");
            observer.unobserve(entries[j].target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    for (var k = 0; k < items.length; k++) {
      if (items[k].classList.contains("reveal-pending")) {
        observer.observe(items[k]);
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLanguageSwitcher();
    initEntryTransition();
    initAnchorNavigation();
    initScrollChrome();
    initMobileDrawer();
    initScrollReveal();
  });
})();
