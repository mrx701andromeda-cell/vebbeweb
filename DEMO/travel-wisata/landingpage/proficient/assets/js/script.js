/* =====================================================
   RANTAU RAYA — Travel & Wisata · Vanilla JS
   ===================================================== */
(function () {
  "use strict";

  /* ---------------- KONFIGURASI ---------------- */
  var WA_NUMBER = "6281234567890"; // ganti dengan nomor WhatsApp bisnis
  var WA_GREETING = {
    id: "Halo Rantau Raya, saya ingin bertanya tentang paket perjalanan.",
    en: "Hello Rantau Raya, I would like to ask about your travel packages."
  };

  /* ---------------- i18n ---------------- */
  var I18N = {
    en: {
      skipLink: "Skip to content",
      brandTag: "Travel & Tours", brandTagF: "Travel & Tours",
      navHome: "Home", navAbout: "About", navDestinasi: "Destinations", navPaket: "Packages",
      navAktivitas: "Experiences", navGaleri: "Gallery", navKontak: "Contact",
      headerCta: "Free Consultation",
      heroAnnot: "Local operator since 2014 — based in Central Kalimantan, covering all of Indonesia",
      heroTitle1: "Explore the archipelago", heroTitle2: "hassle-free.",
      heroLead: "We design private and group journeys to Indonesia's finest islands, temples and living cultures — with clear itineraries, honest pricing and guides who truly know the land.",
      heroCta1: "Plan My Trip", heroCta2: "View Travel Packages",
      statYears: "years hosting guests", statDest: "destinations mapped", statRate: "guests recommend us",
      statNote: "* Figures are demo sample numbers.",
      altHero: "Panorama of Padar Island at sunrise, Komodo Bay, Indonesia",
      aboutAnnot: "About the Operator",
      aboutTitle: "Journeys designed by people who live on this land.",
      altAbout: "Traditional Indonesian boats moored at a tropical beach",
      aboutPhotoNote: "Our guest boat at Teluk Kiluan — documentation photo (sample)",
      aboutP1: "<strong>Rantau Raya</strong> is a local travel operator founded in 2014. We started with one boat and one belief: guests deserve to see Indonesia the way we see it every day — not through a bus window.",
      aboutP2: "Today our team consists of certified guides (HPI), trip planners and boat captains who grew up on the very islands they now guide. Every route is field-tested before it is sold, and every trip uses local suppliers we know personally.",
      aboutP3: "We specialise in small trips — maximum 12 guests — so journeys stay personal, flexible and light on the places we visit.",
      commit1: "Transparent pricing: no hidden fees along the way.",
      commit2: "Certified local guides, fluent in Indonesian & English.",
      commit3: "Responsible travel: local suppliers, we carry our waste home.",
      aboutCta: "Talk directly with our founder",
      edge1Title: "Small trips, max 12 guests",
      edge1Body: "Small groups mean flexible timing, short photo queues, and a guide who has time to talk with every guest.",
      edge2Title: "Routes tested before sold",
      edge2Body: "Every route — including boat hours and rest stops — is scouted by our own team first, so there are no bad surprises.",
      edge3Title: "Honest upfront pricing",
      edge3Body: "Cost breakdowns are written on every package. What's excluded is stated — not hidden.",
      edge4Title: "24/7 emergency during trips",
      edge4Body: "An emergency line is active from landing until departure home. Backup cars and partner clinics are ready in every route town.",
      destAnnot: "Destinations",
      destTitle: "The three directions our guests ask for most.",
      destSub: "All routes below can be combined. Click \"Route detail\" to see highlights, ideal duration, access and on-site tips.",
      destNusaBadge: "Islands & Beaches", destBoroBadge: "Culture & History", destLombokBadge: "Islands & Beaches",
      altDestNusa: "Karst cliffs and lagoon of Nusa Penida, Bali seen from above",
      destNusaDesc: "Towering karst, turquoise lagoons, and still-quiet beaches on Bali's east side. Best season April–October.",
      destNusaMeta: "3–4 days ideal · access by fast boat ±45 min",
      altDestBorobudur: "Borobudur Temple at misty sunrise, Central Java",
      destBoroDesc: "Sunrise over the world's oldest stupa, the royal palace, and batik villages. Comfortable year-round; most beautiful June–August.",
      destBoroMeta: "2–3 days ideal · direct train/flight access",
      altDestLombok: "Lombok coastline with clear turquoise water seen from above",
      destLombokDesc: "The calm of Rinjani, white-sand southern beaches, and three small car-free islands. Best season May–September.",
      destLombokMeta: "4–5 days ideal · direct flight access",
      destDetailBtn: "Route detail",
      detailDestTitle: "Destination Details — highlights, access and tips",
      ddNusa1: "Highlights: Kelingking, Diamond Beach, Blue Lagoon.",
      ddNusa2: "Activities: Manta Point snorkeling, 05.30 sunrise.",
      ddNusa3: "Visit duration: 3 days 2 nights.",
      ddNusa4: "Access: fast boat from Sanur (±45 minutes).",
      ddNusa5: "Tip: rocky karst paths — wear light trekking shoes.",
      ddBoro1: "Highlights: Borobudur sunrise, Prambanan, Malioboro.",
      ddBoro2: "Activities: batik class, night culinary walk, royal palace.",
      ddBoro3: "Visit duration: 2 days 1 night.",
      ddBoro4: "Access: direct train/flight, temple parking available.",
      ddBoro5: "Tip: sunrise tickets are limited — we lock them 14 days ahead.",
      ddLombok1: "Highlights: Merese Hill, Tanjung Aan, Gili Air.",
      ddLombok2: "Activities: turtle snorkeling, sunset horse-riding.",
      ddLombok3: "Visit duration: 4 days 3 nights.",
      ddLombok4: "Access: flight to Lombok, fast boats between gilis.",
      ddLombok5: "Tip: April–June seas are calmest for snorkeling.",
      paketAnnot: "Travel Packages",
      paketTitle: "Honest pricing, open breakdown.",
      paketSub: "The three most-chosen packages. All prices are <strong>indicative per-person prices</strong> for running groups — sample demo figures, final quotes adjust to dates and group size.",
      perPax: "/person",
      pk1Tag: "Open Trip", pk1Name: "Nusa Penida 3D2N",
      pk1Min: "Departs with min. 4 guests · weekly departures",
      pk1F1: "Standard hotel 1 room (included)",
      pk1F2: "Return fast boat & tour car (included)",
      pk1F3: "Snorkeling 2 spots + documentation (included)",
      pk1F4: "Guide & entrance tickets (included)",
      pk1F5: "Flight to Bali (excluded)",
      pk1Cta: "Ask for Schedule",
      pkFlag: "Most Chosen",
      pk2Tag: "Private Trip", pk2Name: "Borobudur & Yogyakarta 3D2N",
      pk2Min: "Depart anytime · 2–8 guests",
      pk2F1: "Heritage hotel (included)",
      pk2F2: "Borobudur sunrise + Prambanan (included)",
      pk2F3: "Batik class & night culinary (included)",
      pk2F4: "Private car + guide (included)",
      pk2F5: "Meals outside itinerary (excluded)",
      pk2Cta: "Lock My Dates",
      pk3Tag: "Private Trip", pk3Name: "Lombok & Gili 4D3N",
      pk3Min: "Depart anytime · 2–10 guests",
      pk3F1: "Beach resort (included)",
      pk3F2: "3-Gili island hopping (included)",
      pk3F3: "Merese Hill sunset (included)",
      pk3F4: "Private car + guide (included)",
      pk3F5: "Flight to Lombok (excluded)",
      pk3Cta: "Request a Quote",
      paketNote: "General terms: 30% down payment locks your date, balance due 7 days before departure. Cancellation 14+ days ahead: 70% refund. All figures on this page are demo samples.",
      itinTitle: "Sample Itinerary — Borobudur & Yogyakarta 3D2N",
      itinD1: "Day 1", itinD1t: "Pickup & Prambanan",
      itinD1b: "Station/airport pickup 09.00 → hotel → Prambanan Temple in the afternoon → Malioboro at night.",
      itinD2: "Day 2", itinD2t: "Borobudur Sunrise",
      itinD2b: "Temple gate 04.30 → sunrise & stupa walk → batik class at noon → royal palace in the afternoon.",
      itinD3: "Day 3", itinD3t: "Culture Village & Transfer",
      itinD3b: "Gudeg breakfast → Pentingsari culture village → airport transfer (ends ±14.00).",
      itinNote: "Accommodation: heritage hotel in town. Rundown adjustable during consultation.",
      actAnnot: "Activities & Experiences",
      actTitle: "What you will actually do on the trip.",
      actSub: "Not just a \"city tour\" — these are the activities we run ourselves with guests.",
      altActSnorkel: "Guests snorkeling in the clear waters of Karimunjawa",
      act1Title: "Snorkeling in calm currents",
      act1Body: "Our chosen spots are shallow and sheltered, perfect for beginners. Gear, floats and a accompanying instructor are included; underwater photos are delivered the same night.",
      altActKuliner: "Satay grilling at a traditional market in Yogyakarta",
      act2Title: "Market food, not tourist restaurants",
      act2Body: "We eat where locals eat: angkringan stalls, morning markets, street-side warungs. Guides explain every dish — and spice level follows your request.",
      altActBorobudur: "Misty sunrise over the stupas of Borobudur Temple",
      act3Title: "Culture straight from its makers",
      act3Body: "Batik classes are taught by artisans, village rituals led by village elders. You bring home cloth you waxed and dyed yourself — not printed souvenirs.",
      transTitle: "Transport & Accommodation",
      transCol1: "Transport", transCol2: "Accommodation",
      trans1: "Private air-conditioned cars (Avanza–Innova by group size).",
      trans2: "Scheduled fast boats & private charter boats.",
      trans3: "Local drivers who know the alternative routes.",
      trans4: "Standard / heritage / beach resort hotels per package.",
      trans5: "Daily housekeeping; breakfast included.",
      trans6: "Room upgrades available at fare difference.",
      altResort: "Tropical resort pool with gazebo and palm trees",
      guideTitle: "Travel Guide — preparation before departure",
      guide1t: "Core packing list",
      guide1b: "Light trekking shoes, hat, SPF 50 sunscreen, personal medication, and long-sleeved clothes for temple visits.",
      guide2t: "Weather & seasons",
      guide2b: "March–October is generally dry on island routes; November–February brings short afternoon showers. We send a forecast 3 days ahead.",
      guide3t: "Destination rules",
      guide3b: "Dress codes apply at temple areas; at conservation zones touching coral and feeding fish are prohibited.",
      guide4t: "Safety",
      guide4b: "Every trip provides life vests for water activities, and our team keeps partner-clinic contacts in every route town.",
      galAnnot: "Travel Gallery", galTitle: "Portraits from the road.",
      galSub: "Click a photo to enlarge. Guest & team trip documentation.",
      altGal1: "Padar Island with winding bays at sunrise", gal1Cap: "Padar Island, NTT",
      altGal2: "Snorkeling in the clear waters of Karimunjawa", gal2Cap: "Snorkeling, Jepara",
      altGal3: "Nusa Penida karst from the air", gal3Cap: "Nusa Penida, Bali",
      altGal4: "Satay grilled at a traditional market", gal4Cap: "Night Market, Yogyakarta",
      altGal5: "Borobudur Temple at misty sunrise", gal5Cap: "Borobudur, Central Java",
      altGal6: "Tropical resort pool", gal6Cap: "Guest Resort, Lombok",
      videoTitle: "Feel the atmosphere in 60 seconds",
      videoNote: "* Demo video — replace with your business profile film.",
      testiAnnot: "Testimonials", testiTitle: "Words from guests who have sailed.",
      testiNote: "* Testimonials above are samples for demo purposes.",
      faqAnnot: "FAQ", faqTitle: "Most frequently asked.",
      faq1q: "What is the minimum number of travellers?",
      faq1a: "Open trips run with a minimum of 4 guests on scheduled dates; private trips depart from 2 guests at any time.",
      faq2q: "Are flights included in the price?",
      faq2a: "No. All transport inside the route is included, but flights to the route's starting city are outside the package price so you can freely choose your entry point.",
      faq3q: "How do payment and cancellation work?",
      faq3a: "A 30% down payment locks your date; the balance is due 7 days before departure. Cancellations 14+ days ahead receive a 70% refund; later cancellations follow supplier policies.",
      faq4q: "Are trips suitable for children or seniors?",
      faq4a: "Very suitable. Private trip pacing can be slowed, and we prepare no-trekking alternative routes for senior guests — just mention it during consultation.",
      faq5q: "Do guides speak English?",
      faq5a: "Yes, our guides are certified and actively use English. For other languages (Mandarin, etc.) we provide guides on special request.",
      kontakAnnot: "Contact", kontakTitle: "Tell us the trip you're imagining.",
      kontakSub: "Fill in this short form — your message opens in our WhatsApp, ready to send.",
      fName: "Name", fNamePh: "Your full name",
      fDest: "Destination of interest", fDestPh: "— Choose one —", fDestCustom: "Undecided / other",
      fDate: "Approximate date", fPax: "Number of guests", fMsg: "Message",
      fMsgPh: "Example: 2 adults + 1 child, we like calm beaches…",
      fSubmit: "Send via WhatsApp",
      fOk: "Your message is ready in WhatsApp — just press send.",
      waFormIntro: "Hello Rantau Raya! I would like to plan a trip.",
      waFormDest: "Destination", waFormDate: "Approximate date", waFormPax: "Guests", waFormMsg: "Message",
      kcWa: "WhatsApp", kcAddr: "Office",
      kcAddrValue: "Jl. Cendana Raya No. 12, Palangka Raya, Central Kalimantan 73111 · Mon–Sat 08.00–18.00 WIB",
      footerDesc: "Local travel operator for private & group trips to Indonesia's finest destinations. Hosting guests since 2014.",
      footerRights: "All rights reserved.",
      footerDemo: "VEBBEWEB demo site — all content (testimonials, prices, figures) are samples.",
      errName: "Please enter your name.",
      errDest: "Please choose a destination.",
      errPax: "Enter the number of guests (1–12).",
      errMsg: "Write a short message so we can help better."
    }
  };

  var rootEl = document.documentElement;
  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || null;
  }

  var lang = "id";
  var bindings = [];

  function cacheBindings() {
    bindings = [];
    document.querySelectorAll("[data-i18n], [data-i18n-ph], [data-i18n-alt]").forEach(function (el) {
      bindings.push({
        el: el,
        attr: el.hasAttribute("data-i18n") ? "text" : (el.hasAttribute("data-i18n-ph") ? "ph" : "alt"),
        key: el.getAttribute("data-i18n") || el.getAttribute("data-i18n-ph") || el.getAttribute("data-i18n-alt")
      });
    });
  }

  function applyLang(next) {
    lang = next;
    rootEl.setAttribute("lang", next === "en" ? "en" : "id");
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(WA_GREETING[next]);
    });
    if (next === "en") {
      bindings.forEach(function (b) {
        var val = I18N.en[b.key];
        if (val === undefined) return;
        if (b.attr === "text") b.el.innerHTML = val;
        else if (b.attr === "ph") b.el.setAttribute("placeholder", val);
        else b.el.setAttribute("alt", val);
      });
    } else {
      bindings.forEach(function (b) {
        var orig = b.el.getAttribute("data-orig");
        if (orig === null) return;
        if (b.attr === "text") b.el.innerHTML = orig;
        else if (b.attr === "ph") b.el.setAttribute("placeholder", orig);
        else b.el.setAttribute("alt", orig);
      });
    }
    document.querySelectorAll(".lang-toggle").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === next);
    });
    if (langCurrent) langCurrent.textContent = next.toUpperCase();
    try { localStorage.setItem("rr-lang", next); } catch (e) { /* storage unavailable */ }
    updateTestiSizes();
  }

  /* ---------------- Header & mobile nav ---------------- */
  var header = document.getElementById("siteHeader");
  var nav = document.getElementById("mainNav");
  var burger = document.getElementById("navToggle");

  function onScrollHeader() {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  /* Active menu on scroll */
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  var watchedSections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  function highlightNav() {
    var pos = window.scrollY + 140;
    var currentId = "";
    watchedSections.forEach(function (sec) {
      if (sec.offsetTop <= pos) currentId = sec.id;
    });
    navLinks.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
    });
  }
  window.addEventListener("scroll", highlightNav, { passive: true });
  highlightNav();

  /* ---------------- Language toggle buttons ---------------- */
  document.getElementById("langToggle").addEventListener("click", function () {
    applyLang(lang === "id" ? "en" : "id");
  });
  document.querySelectorAll(".lang-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () { applyLang(btn.getAttribute("data-lang")); });
  });

  /* ---------------- Scroll reveal ---------------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------------- Animated counters ---------------- */
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-target"), 10) || 0;
    var start = null;
    var dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll(".counter").forEach(function (el) { cio.observe(el); });
  } else {
    document.querySelectorAll(".counter").forEach(function (el) {
      el.textContent = el.getAttribute("data-target");
    });
  }

  /* ---------------- Smooth scroll for anchor links ---------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 86;
      window.scrollTo({ top: top, behavior: "smooth" });
    });
  });

  /* Destination card -> detail block scroll */
  document.querySelectorAll(".dest-detail-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-detail"));
      if (target) {
        var top = target.getBoundingClientRect().top + window.scrollY - 86;
        window.scrollTo({ top: top, behavior: "smooth" });
      }
    });
  });

  /* ---------------- Back to top ---------------- */
  var backTop = document.getElementById("backTop");
  window.addEventListener("scroll", function () {
    backTop.classList.toggle("show", window.scrollY > 600);
  }, { passive: true });
  backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------------- FAQ accordion ---------------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    q.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".faq-a").style.maxHeight = null;
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
        q.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------------- Testimonial slider ---------------- */
  var track = document.getElementById("testiTrack");
  var slides = track ? Array.prototype.slice.call(track.children) : [];
  var dotsWrap = document.getElementById("testiDots");
  var current = 0;
  var autoTimer = null;

  function slideWidth() { return track.clientWidth; }
  function goTo(i) {
    current = (i + slides.length) % slides.length;
    track.style.transform = "translateX(-" + current * slideWidth() + "px)";
    dotsWrap.querySelectorAll("button").forEach(function (d, di) {
      d.classList.toggle("active", di === current);
    });
  }
  function updateTestiSizes() {
    if (!track) return;
    goTo(current);
  }
  if (slides.length) {
    slides.forEach(function (_, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "Testimoni " + (i + 1));
      b.addEventListener("click", function () { goTo(i); restartAuto(); });
      dotsWrap.appendChild(b);
    });
    document.getElementById("testiPrev").addEventListener("click", function () { goTo(current - 1); restartAuto(); });
    document.getElementById("testiNext").addEventListener("click", function () { goTo(current + 1); restartAuto(); });
    function restartAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(function () { goTo(current + 1); }, 6000);
    }
    restartAuto();
    window.addEventListener("resize", updateTestiSizes);
    goTo(0);
  }

  /* ---------------- Lightbox gallery ---------------- */
  var galItems = Array.prototype.slice.call(document.querySelectorAll(".gal-item"));
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var lbIndex = 0;

  function openLb(i) {
    lbIndex = (i + galItems.length) % galItems.length;
    var img = galItems[lbIndex].querySelector("img");
    var cap = galItems[lbIndex].querySelector(".gal-cap span");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = cap ? cap.textContent : "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeLb() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }
  galItems.forEach(function (item, i) {
    item.addEventListener("click", function () { openLb(i); });
    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");
    item.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(i); }
    });
  });
  document.getElementById("lbClose").addEventListener("click", closeLb);
  document.getElementById("lbPrev").addEventListener("click", function () { openLb(lbIndex - 1); });
  document.getElementById("lbNext").addEventListener("click", function () { openLb(lbIndex + 1); });
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLb();
  });
  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") openLb(lbIndex - 1);
    if (e.key === "ArrowRight") openLb(lbIndex + 1);
  });

  /* ---------------- Contact form -> WhatsApp ---------------- */
  var form = document.getElementById("contactForm");
  var formOk = document.getElementById("formOk");

  function setErr(input, msg) {
    var field = input.closest(".field");
    var slot = field.querySelector(".field-err");
    field.classList.toggle("invalid", Boolean(msg));
    slot.textContent = msg || "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nama = document.getElementById("fNama");
    var tujuan = document.getElementById("fTujuan");
    var tanggal = document.getElementById("fTanggal");
    var jumlah = document.getElementById("fJumlah");
    var pesan = document.getElementById("fPesan");
    var ok = true;

    if (!nama.value.trim()) { setErr(nama, t("errName")); ok = false; } else setErr(nama, "");
    if (!tujuan.value) { setErr(tujuan, t("errDest")); ok = false; } else setErr(tujuan, "");
    var pax = parseInt(jumlah.value, 10);
    if (!pax || pax < 1 || pax > 12) { setErr(jumlah, t("errPax")); ok = false; } else setErr(jumlah, "");
    if (!pesan.value.trim()) { setErr(pesan, t("errMsg")); ok = false; } else setErr(pesan, "");

    if (!ok) return;

    var lines = [
      t("waFormIntro"),
      "",
      t("fName") + ": " + nama.value.trim(),
      t("waFormDest") + ": " + tujuan.value
    ];
    if (tanggal.value) lines.push(t("waFormDate") + ": " + tanggal.value);
    lines.push(t("waFormPax") + ": " + pax);
    lines.push(t("waFormMsg") + ": " + pesan.value.trim());

    var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener");
    formOk.hidden = false;
  });

  /* ---------------- Init ---------------- */
  document.querySelectorAll("[data-i18n], [data-i18n-ph], [data-i18n-alt]").forEach(function (el) {
    el.setAttribute("data-orig", el.innerHTML);
  });
  cacheBindings();
  var saved = null;
  try { saved = localStorage.getItem("rr-lang"); } catch (e) { /* storage unavailable */ }
  if (saved === "en") applyLang("en");

})();
