/* ==========================================================================
   Racik Pagi — Pure Business Logic Helpers (Browser & Node compatible)
   ========================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.RacikLogic = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function formatIDR(amount) {
    var num = Number(amount);
    if (!Number.isFinite(num) || num < 0) num = 0;
    return 'Rp ' + Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function calculateDishTotal(basePrice, addonPrices) {
    var total = Number(basePrice) || 0;
    if (Array.isArray(addonPrices)) {
      for (var i = 0; i < addonPrices.length; i++) {
        var extra = Number(addonPrices[i]);
        if (Number.isFinite(extra) && extra > 0) {
          total += extra;
        }
      }
    }
    return Math.round(total);
  }

  function filterItemsByCategory(items, category) {
    if (!Array.isArray(items)) return [];
    if (!category || category === 'all') return items.slice();
    return items.filter(function (item) {
      return item && item.category === category;
    });
  }

  function resolveDrinkPrice(drink, temp) {
    if (!drink) return 0;
    if (temp === 'iced' && Number.isFinite(Number(drink.priceIced))) {
      return Number(drink.priceIced);
    }
    if (temp === 'hot' && Number.isFinite(Number(drink.priceHot))) {
      return Number(drink.priceHot);
    }
    return Number(drink.priceHot || drink.priceIced || 0);
  }

  function validateReservationForm(values) {
    var errors = {};
    var name = (values.name || '').trim();
    var phone = (values.phone || '').trim();
    var email = (values.email || '').trim();
    var date = (values.date || '').trim();
    var time = (values.time || '').trim();
    var guests = Number(values.guests);

    if (name.length < 2) {
      errors.name = 'err_name';
    }
    var digitsOnly = phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      errors.phone = 'err_phone';
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'err_email';
    }
    if (!date) {
      errors.date = 'err_date';
    }
    if (!time) {
      errors.time = 'err_time';
    }
    if (!Number.isFinite(guests) || guests < 1 || guests > 20) {
      errors.guests = 'err_guests';
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors
    };
  }

  function normalizeLang(value) {
    return value === 'en' ? 'en' : 'id';
  }

  function buildWhatsAppUrl(phoneDigits, message) {
    var cleanPhone = String(phoneDigits || '').replace(/[^\d]/g, '');
    return 'https://wa.me/' + cleanPhone + '?text=' + encodeURIComponent(message || '');
  }

  return {
    formatIDR: formatIDR,
    calculateDishTotal: calculateDishTotal,
    filterItemsByCategory: filterItemsByCategory,
    resolveDrinkPrice: resolveDrinkPrice,
    validateReservationForm: validateReservationForm,
    normalizeLang: normalizeLang,
    buildWhatsAppUrl: buildWhatsAppUrl
  };
}));
