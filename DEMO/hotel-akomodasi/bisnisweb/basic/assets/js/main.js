/**
 * AVARA BOUTIQUE — D039 Interactive Controller (Vanilla JS, Zero Dependencies)
 * Works seamlessly on both HTTP servers and direct local file:// previews.
 */

(function () {
  "use strict";

  var CONFIG = window.AVARA_CONFIG || {};
  var DICT = window.AVARA_TRANSLATIONS || {};
  var ROOMS = window.AVARA_ROOMS || [];
  var MENU = window.AVARA_MENU || [];

  var currentLang = getSavedLang();
  var activeRoomId = getRoomFromUrl() || (ROOMS[0] ? ROOMS[0].id : "deluxe");
  var activeMenuCategory = "all";
  var activeRoomFilter = "all";

  function getSavedLang() {
    try {
      var saved = window.localStorage.getItem(CONFIG.storageKey || "avara_boutique_lang");
      if (saved === "en" || saved === "id") return saved;
    } catch (e) {
      /* localStorage unavailable */
    }
    return CONFIG.defaultLang || "id";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(CONFIG.storageKey || "avara_boutique_lang", lang);
    } catch (e) {
      /* localStorage unavailable */
    }
  }

  function t(key) {
    var table = DICT[currentLang] || DICT.id || {};
    if (Object.prototype.hasOwnProperty.call(table, key)) {
      return table[key];
    }
    if (DICT.id && Object.prototype.hasOwnProperty.call(DICT.id, key)) {
      return DICT.id[key];
    }
    return "";
  }

  function getRoomFromUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      var roomParam = params.get("room");
      if (roomParam && ROOMS.some(function (r) { return r.id === roomParam; })) {
        return roomParam;
      }
    } catch (e) {
      /* ignore */
    }
    return null;
  }

  function buildWhatsAppUrl(message) {
    var phone = CONFIG.whatsappNumber || "6281234567890";
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
  }

  /* Apply translations to static DOM nodes */
  function applyTranslations() {
    document.documentElement.lang = currentLang;

    var pageKey = document.body.getAttribute("data-page") || "home";
    var metaTitle = t("meta." + pageKey + ".title");
    var metaDesc = t("meta." + pageKey + ".desc");
    if (metaTitle) document.title = metaTitle;
    var descEl = document.querySelector('meta[name="description"]');
    if (descEl && metaDesc) descEl.setAttribute("content", metaDesc);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      var val = t(key);
      if (val) el.setAttribute("placeholder", val);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      var val = t(key);
      if (val) el.setAttribute("alt", val);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      var val = t(key);
      if (val) el.setAttribute("aria-label", val);
    });

    /* Sync language switcher button states */
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var isTarget = btn.getAttribute("data-lang-btn") === currentLang;
      btn.classList.toggle("is-active", isTarget);
      btn.setAttribute("aria-pressed", String(isTarget));
    });

    /* Sync default WhatsApp links */
    document.querySelectorAll("[data-wa-type]").forEach(function (link) {
      var type = link.getAttribute("data-wa-type");
      var msg = "";
      if (type === "dining") {
        msg = currentLang === "en"
          ? "Hello Avara Boutique, I would like to inquire about reserving a table at Senja Dining."
          : "Halo Avara Boutique, saya ingin menanyakan reservasi meja di Senja Dining.";
      } else if (type === "spa") {
        msg = currentLang === "en"
          ? "Hello Avara Boutique, I would like to inquire about botanical spa treatments."
          : "Halo Avara Boutique, saya ingin menanyakan jadwal perawatan spa botani.";
      } else {
        msg = currentLang === "en"
          ? "Hello Avara Boutique, I would like to inquire about room availability and rates."
          : "Halo Avara Boutique, saya ingin menanyakan ketersediaan kamar dan informasi tarif.";
      }
      link.setAttribute("href", buildWhatsAppUrl(msg));
    });

    /* Re-render dynamic views */
    renderRoomsCatalog();
    renderRoomDetail();
    renderDiningMenu();
    syncRoomSelectOptions();
  }

  /* Bind ID / EN language toggle buttons */
  function initLangSwitcher() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-lang-btn");
        if (next === "id" || next === "en") {
          currentLang = next;
          saveLang(next);
          applyTranslations();
          clearFormErrors();
        }
      });
    });
  }

  /* Sticky header & Back-to-Top visibility */
  function initScrollChrome() {
    var header = document.querySelector(".site-header");
    var backToTop = document.querySelector(".back-to-top");

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 40);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 420);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* Mobile Drawer Navigation */
  function initMobileDrawer() {
    var openBtn = document.querySelector("[data-menu-open]");
    var closeBtn = document.querySelector("[data-menu-close]");
    var drawer = document.querySelector("#mobile-drawer");
    if (!openBtn || !drawer) return;

    function openDrawer() {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      openBtn.focus();
    }

    openBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);

    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        closeDrawer();
      });
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* Anchored Vertical Storytelling Rail Scrollspy */
  function initStoryRail() {
    var railLinks = document.querySelectorAll(".story-rail__link");
    if (!railLinks.length) return;

    var chapters = Array.prototype.map.call(railLinks, function (link) {
      var id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    });

    function updateRail() {
      var scrollPos = window.scrollY + window.innerHeight * 0.35;
      var activeIdx = 0;
      chapters.forEach(function (sec, i) {
        if (sec && sec.offsetTop <= scrollPos) activeIdx = i;
      });
      railLinks.forEach(function (link, i) {
        link.classList.toggle("is-active", i === activeIdx);
      });
    }

    window.addEventListener("scroll", updateRail, { passive: true });
    updateRail();
  }

  /* Rooms Catalog Page (pages/tipe-kamar.html) */
  function renderRoomsCatalog() {
    var grid = document.querySelector("#rooms-catalog-grid");
    var tbody = document.querySelector("#rooms-compare-tbody");
    if (!grid) return;

    var filtered = ROOMS.filter(function (room) {
      return activeRoomFilter === "all" || room.category === activeRoomFilter;
    });

    grid.innerHTML = filtered.map(function (room) {
      var detailHref = "detail-kamar.html?room=" + encodeURIComponent(room.id);
      var metaLine = room.areaSqm + " m² · " + room.guestsMax + " " + t("detail.guestsUnit") + " · " + room.bed[currentLang];
      return (
        '<article class="room-card">' +
          '<a href="' + detailHref + '" class="photo-frame photo-frame--4-3">' +
            '<img src="' + room.image + '" alt="' + room.alt[currentLang] + '" loading="lazy" width="1200" height="896">' +
          '</a>' +
          '<div class="room-card__body">' +
            '<div class="room-card__meta">' +
              '<span class="chapter-index--inline">' + room.index + '</span>' +
              '<span>' + metaLine + '</span>' +
            '</div>' +
            '<h2 class="room-card__title">' + room.name[currentLang] + '</h2>' +
            '<p class="room-card__desc">' + room.summary[currentLang] + '</p>' +
            '<div class="room-card__footer">' +
              '<div class="room-rate">' +
                '<span class="room-rate__label">' + t("home.ch2.rateLabel") + '</span>' +
                '<span class="room-rate__value">IDR ' + room.rateIdr + ' <small style="font-family:var(--font-sans);font-size:0.75rem;font-weight:400;color:var(--ink-muted);">' + t("home.ch2.perNight") + '</small></span>' +
              '</div>' +
              '<a href="' + detailHref + '" class="link-editorial">' + t("btn.viewDetail") + ' &rarr;</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    if (tbody) {
      tbody.innerHTML = ROOMS.map(function (room) {
        var detailHref = "detail-kamar.html?room=" + encodeURIComponent(room.id);
        return (
          '<tr style="border-bottom:1px solid var(--rule-light);">' +
            '<td style="padding:1rem 1rem 1rem 0;font-family:var(--font-serif);font-size:1.2rem;"><a href="' + detailHref + '" style="text-decoration:underline;text-underline-offset:4px;">' + room.name[currentLang] + '</a></td>' +
            '<td style="padding:1rem;" class="tabular-nums">' + room.areaSqm + ' m²</td>' +
            '<td style="padding:1rem;" class="tabular-nums">' + room.guestsMax + ' ' + t("detail.guestsUnit") + '</td>' +
            '<td style="padding:1rem;">' + room.bed[currentLang] + '</td>' +
            '<td style="padding:1rem 0 1rem 1rem;text-align:right;font-weight:600;color:var(--accent-terracotta);" class="tabular-nums">IDR ' + room.rateIdr + '</td>' +
          '</tr>'
        );
      }).join("");
    }
  }

  function initRoomFilterTabs() {
    var tabs = document.querySelectorAll("[data-room-filter]");
    if (!tabs.length) return;
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activeRoomFilter = tab.getAttribute("data-room-filter") || "all";
        tabs.forEach(function (other) {
          var isActive = other === tab;
          other.classList.toggle("is-active", isActive);
          other.setAttribute("aria-pressed", String(isActive));
        });
        renderRoomsCatalog();
      });
    });
  }

  /* Room Detail Page (pages/detail-kamar.html) */
  function renderRoomDetail() {
    var container = document.querySelector("#room-detail-root");
    var tabsWrap = document.querySelector("#room-switcher-tabs");
    if (!container || !ROOMS.length) return;

    var room = ROOMS.find(function (r) { return r.id === activeRoomId; }) || ROOMS[0];

    if (tabsWrap) {
      tabsWrap.innerHTML = ROOMS.map(function (item) {
        var isActive = item.id === room.id;
        return (
          '<button type="button" class="filter-tab' + (isActive ? " is-active" : "") + '" ' +
          'data-select-room="' + item.id + '" aria-pressed="' + String(isActive) + '">' +
            item.index + ". " + item.name[currentLang] +
          '</button>'
        );
      }).join("");

      tabsWrap.querySelectorAll("[data-select-room]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeRoomId = btn.getAttribute("data-select-room") || "deluxe";
          try {
            var url = new URL(window.location.href);
            url.searchParams.set("room", activeRoomId);
            window.history.replaceState({}, "", url.toString());
          } catch (e) {
            /* ignore history errors on file:// */
          }
          renderRoomDetail();
          syncRoomSelectOptions();
        });
      });
    }

    var amenitiesHtml = room.amenities[currentLang].map(function (item) {
      return "<li>" + item + "</li>";
    }).join("");

    var roomWaMsg = currentLang === "en"
      ? "Hello Avara Boutique, I would like to inquire about availability for " + room.name.en + " (sample rate IDR " + room.rateIdr + "/night)."
      : "Halo Avara Boutique, saya ingin menanyakan ketersediaan untuk " + room.name.id + " (tarif contoh IDR " + room.rateIdr + "/malam).";

    container.innerHTML =
      '<div class="split-grid" style="align-items:start;">' +
        '<div>' +
          '<div class="photo-frame photo-frame--4-3">' +
            '<img src="' + room.image + '" alt="' + room.alt[currentLang] + '" width="1200" height="896">' +
          '</div>' +
          '<div class="photo-caption-bar">' +
            '<span class="photo-caption-bar__fig">Fig. ' + room.index + '</span>' +
            '<span>' + room.figCaption[currentLang] + '</span>' +
          '</div>' +
          '<div class="photo-frame photo-frame--16-9 mt-3">' +
            '<img src="' + room.secondaryImage + '" alt="' + room.name[currentLang] + ' — ' + (currentLang === "en" ? "secondary room detail" : "detail ruang tambahan") + '" loading="lazy" width="1200" height="896">' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:1.5rem;">' +
          '<div>' +
            '<span class="chapter-index--inline">' + room.index + '</span>' +
            '<h2 class="display-lg mt-1">' + room.name[currentLang] + '</h2>' +
            '<p class="editorial-prose mt-2">' + room.description[currentLang] + '</p>' +
          '</div>' +
          '<dl class="spec-list">' +
            '<div class="spec-list__item"><dt>' + t("detail.spec.area") + '</dt><dd>' + room.areaSqm + ' m²</dd></div>' +
            '<div class="spec-list__item"><dt>' + t("detail.spec.guests") + '</dt><dd>' + room.guestsMax + ' ' + t("detail.guestsUnit") + '</dd></div>' +
            '<div class="spec-list__item"><dt>' + t("detail.spec.floor") + '</dt><dd>' + (currentLang === "en" ? room.floorEn : room.floor) + '</dd></div>' +
            '<div class="spec-list__item"><dt>' + t("detail.spec.bed") + '</dt><dd style="font-size:1.05rem;">' + room.bed[currentLang] + '</dd></div>' +
            '<div class="spec-list__item"><dt>' + t("detail.spec.view") + '</dt><dd style="font-size:1.05rem;">' + room.view[currentLang] + '</dd></div>' +
            '<div class="spec-list__item"><dt>' + t("detail.spec.rate") + '</dt><dd style="color:var(--accent-terracotta);">IDR ' + room.rateIdr + '</dd></div>' +
          '</dl>' +
          '<div>' +
            '<h3 class="editorial-label editorial-label--muted">' + t("detail.amenities.title") + '</h3>' +
            '<ul class="amenities-columns">' + amenitiesHtml + '</ul>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:1rem;padding-top:0.5rem;">' +
            '<a href="#inquiry-section" class="btn btn-primary">' + t("btn.submitInquiry") + '</a>' +
            '<a href="' + buildWhatsAppUrl(roomWaMsg) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline">' + t("btn.reserveWa") + '</a>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  /* Dining Menu Page (pages/restoran-dining.html) */
  function renderDiningMenu() {
    var container = document.querySelector("#dining-menu-list");
    if (!container) return;

    var filtered = MENU.filter(function (item) {
      return activeMenuCategory === "all" || item.category === activeMenuCategory;
    });

    container.innerHTML = filtered.map(function (item) {
      return (
        '<article class="menu-entry">' +
          '<div class="menu-entry__head">' +
            '<h3 class="menu-entry__name">' + item.name[currentLang] + '</h3>' +
            '<span class="menu-entry__price">' + item.price + '</span>' +
          '</div>' +
          '<p class="menu-entry__desc">' + item.desc[currentLang] + '</p>' +
          '<span class="menu-entry__note">' + item.note[currentLang] + '</span>' +
        '</article>'
      );
    }).join("");
  }

  function initDiningTabs() {
    var tabs = document.querySelectorAll("[data-menu-tab]");
    if (!tabs.length) return;
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activeMenuCategory = tab.getAttribute("data-menu-tab") || "all";
        tabs.forEach(function (other) {
          var isActive = other === tab;
          other.classList.toggle("is-active", isActive);
          other.setAttribute("aria-pressed", String(isActive));
        });
        renderDiningMenu();
      });
    });
  }

  /* Accessible Accordion (Policies) */
  function initAccordions() {
    document.querySelectorAll(".accordion-trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var expanded = btn.getAttribute("aria-expanded") === "true";
        var panelId = btn.getAttribute("aria-controls");
        var panel = panelId ? document.getElementById(panelId) : null;
        btn.setAttribute("aria-expanded", String(!expanded));
        if (panel) panel.hidden = expanded;
      });
    });
  }

  /* Sync select dropdown options on Inquiry Form */
  function syncRoomSelectOptions() {
    var sel = document.querySelector("#inq-room");
    if (!sel) return;
    var previous = sel.value || activeRoomId;
    sel.innerHTML = ROOMS.map(function (r) {
      var selected = r.id === previous ? " selected" : "";
      return '<option value="' + r.id + '"' + selected + '>' + r.name[currentLang] + ' — IDR ' + r.rateIdr + '</option>';
    }).join("");
  }

  function clearFormErrors() {
    document.querySelectorAll(".form-field.has-error").forEach(function (f) {
      f.classList.remove("has-error");
    });
    document.querySelectorAll(".field-error").forEach(function (el) {
      el.textContent = "";
    });
  }

  /* Client-side Demo Inquiry Form */
  function initInquiryForm() {
    var form = document.querySelector("#reservation-inquiry-form");
    var confirmBox = document.querySelector("#inquiry-confirmation");
    if (!form || !confirmBox) return;

    function setError(inputId, msg) {
      var input = document.getElementById(inputId);
      if (!input) return;
      var wrap = input.closest(".form-field");
      if (wrap) wrap.classList.add("has-error");
      var errEl = wrap ? wrap.querySelector(".field-error") : null;
      if (errEl) errEl.textContent = msg;
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      clearFormErrors();

      var name = (document.getElementById("inq-name").value || "").trim();
      var email = (document.getElementById("inq-email").value || "").trim();
      var phone = (document.getElementById("inq-phone").value || "").trim();
      var roomVal = document.getElementById("inq-room").value;
      var checkin = document.getElementById("inq-checkin").value;
      var checkout = document.getElementById("inq-checkout").value;
      var guests = document.getElementById("inq-guests").value;
      var notes = (document.getElementById("inq-notes").value || "").trim();

      var valid = true;
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      var digitsOnly = phone.replace(/\D/g, "");

      if (name.length < 2) {
        setError("inq-name", t("detail.form.err.name"));
        valid = false;
      }
      if (!emailOk) {
        setError("inq-email", t("detail.form.err.email"));
        valid = false;
      }
      if (digitsOnly.length < 9) {
        setError("inq-phone", t("detail.form.err.phone"));
        valid = false;
      }
      if (!checkin) {
        setError("inq-checkin", t("detail.form.err.checkin"));
        valid = false;
      }
      if (!checkout || (checkin && checkout <= checkin)) {
        setError("inq-checkout", t("detail.form.err.checkout"));
        valid = false;
      }

      if (!valid) {
        var firstErr = form.querySelector(".has-error input, .has-error select");
        if (firstErr) firstErr.focus();
        return;
      }

      var chosenRoom = ROOMS.find(function (r) { return r.id === roomVal; }) || ROOMS[0];
      var summaryLines = currentLang === "en"
        ? [
            "Hello Avara Boutique, here is my stay inquiry summary (demo):",
            "Name: " + name,
            "Email: " + email,
            "WhatsApp: " + phone,
            "Room: " + chosenRoom.name.en,
            "Check-in: " + checkin,
            "Check-out: " + checkout,
            "Guests: " + guests,
            notes ? "Notes: " + notes : ""
          ].filter(Boolean).join("\n")
        : [
            "Halo Avara Boutique, berikut ringkasan pertanyaan menginap saya (demo):",
            "Nama: " + name,
            "Email: " + email,
            "WhatsApp: " + phone,
            "Kamar: " + chosenRoom.name.id,
            "Check-in: " + checkin,
            "Check-out: " + checkout,
            "Jumlah Tamu: " + guests,
            notes ? "Catatan: " + notes : ""
          ].filter(Boolean).join("\n");

      var detailsHtml =
        "<strong>" + (currentLang === "en" ? "Guest" : "Tamu") + ":</strong> " + escapeHtml(name) + " · " + escapeHtml(email) + "<br>" +
        "<strong>" + (currentLang === "en" ? "Room" : "Kamar") + ":</strong> " + escapeHtml(chosenRoom.name[currentLang]) + " (" + escapeHtml(guests) + " " + t("detail.guestsUnit") + ")<br>" +
        "<strong>" + (currentLang === "en" ? "Dates" : "Tanggal") + ":</strong> " + escapeHtml(checkin) + " &rarr; " + escapeHtml(checkout);

      form.classList.add("is-hidden");
      confirmBox.classList.remove("is-hidden");
      confirmBox.querySelector("#confirm-summary-text").innerHTML = detailsHtml;
      confirmBox.querySelector("#confirm-wa-btn").setAttribute("href", buildWhatsAppUrl(summaryLines));
      confirmBox.focus();
    });

    var resetBtn = document.querySelector("#confirm-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        clearFormErrors();
        confirmBox.classList.add("is-hidden");
        form.classList.remove("is-hidden");
        syncRoomSelectOptions();
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Initialize everything once DOM is ready */
  document.addEventListener("DOMContentLoaded", function () {
    initLangSwitcher();
    initScrollChrome();
    initMobileDrawer();
    initStoryRail();
    initRoomFilterTabs();
    initDiningTabs();
    initAccordions();
    initInquiryForm();
    applyTranslations();
  });
})();
