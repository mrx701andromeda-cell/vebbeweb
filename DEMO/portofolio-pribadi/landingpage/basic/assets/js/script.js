(function () {
  var WA_NUMBER = "6281234567890";
  var currentLang = "id";

  var COPY = {
    id: {
      title: "Raka Pradipta — Desainer Produk & Identitas Ruang | Portofolio Pribadi",
      error: "Mohon lengkapi nama, alamat email yang valid, dan pesan singkat Anda.",
      ok: "Format pesan siap! Membuka tautan WhatsApp dengan ringkasan kebutuhan Anda.",
      intro: "Halo Raka Pradipta, saya ingin berdiskusi tentang proyek baru.",
      labels: { name: "Nama", email: "Email", topic: "Topik", msg: "Pesan" }
    },
    en: {
      title: "Raka Pradipta — Product Designer & Spatial Identity | Personal Portfolio",
      error: "Please fill in your name, a valid email address, and a short message.",
      ok: "Brief ready! Opening WhatsApp with your structured inquiry.",
      intro: "Hello Raka Pradipta, I would like to discuss a new project.",
      labels: { name: "Name", email: "Email", topic: "Topic", msg: "Message" }
    }
  };

  // Language switcher
  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "id";
    document.documentElement.lang = currentLang;
    document.title = COPY[currentLang].title;

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    document.querySelectorAll("[data-id][data-en]").forEach(function (el) {
      el.textContent = el.getAttribute("data-" + currentLang);
    });

    document.querySelectorAll("[data-ph-id][data-ph-en]").forEach(function (el) {
      el.setAttribute("placeholder", el.getAttribute("data-ph-" + currentLang));
    });

    var feedback = document.getElementById("form-feedback");
    if (feedback) feedback.textContent = "";
  }

  document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang-btn"));
    });
  });

  // Mobile menu
  var menuBtn = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("nav-mobile");
  if (menuBtn && mobileNav) {
    var setMenu = function (open) {
      mobileNav.classList.toggle("is-open", open);
      document.documentElement.classList.toggle("menu-open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    menuBtn.addEventListener("click", function () {
      setMenu(!mobileNav.classList.contains("is-open"));
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    // Harus sama dengan breakpoint menu di style.css (min-width: 768px)
    var desktopQuery = window.matchMedia("(min-width: 768px)");
    var onBreakpoint = function (e) { if (e.matches) setMenu(false); };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", onBreakpoint);
    else desktopQuery.addListener(onBreakpoint);
  }

  // Active chapter vertical rail scroll spy
  var railLinks = Array.prototype.slice.call(document.querySelectorAll(".rail-chapters a"));
  var counterEl = document.getElementById("rail-current");
  var sections = railLinks
    .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      var visible = entries
        .filter(function (e) { return e.isIntersecting; })
        .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
      if (!visible.length) return;
      var activeId = visible[0].target.id;
      railLinks.forEach(function (a) {
        var match = a.getAttribute("href") === "#" + activeId;
        a.classList.toggle("is-active", match);
        if (match && counterEl) counterEl.textContent = a.textContent.trim();
      });
    }, { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] });

    sections.forEach(function (s) { observer.observe(s); });
  }

  // Contact form validation -> WhatsApp
  var form = document.getElementById("contact-form");
  var feedbackEl = document.getElementById("form-feedback");
  if (form && feedbackEl) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (document.getElementById("f-name").value || "").trim();
      var email = (document.getElementById("f-email").value || "").trim();
      var topic = document.getElementById("f-topic").value || "";
      var msg = (document.getElementById("f-message").value || "").trim();
      var validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !validEmail || msg.length < 6) {
        feedbackEl.textContent = COPY[currentLang].error;
        return;
      }

      var lbl = COPY[currentLang].labels;
      var text = COPY[currentLang].intro + "\n\n" +
        lbl.name + ": " + name + "\n" +
        lbl.email + ": " + email + "\n" +
        lbl.topic + ": " + topic + "\n" +
        lbl.msg + ": " + msg;

      feedbackEl.textContent = COPY[currentLang].ok;
      window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
    });
  }

  applyLang("id");
})();
