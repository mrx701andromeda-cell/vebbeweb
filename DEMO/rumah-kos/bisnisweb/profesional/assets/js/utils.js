(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.KamarUtils = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  var DEMO_WA_PHONE = '6281390806868';
  var DEMO_EMAIL = 'halo@kamarkawan.example';
  var DEMO_BRAND = 'Kamar Kawan';

  function normalizeLang(input) {
    return input === 'en' ? 'en' : 'id';
  }

  function formatIDR(amount) {
    var num = Math.max(0, Math.round(Number(amount) || 0));
    return 'Rp ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  /**
   * Pure rent & deposit estimator for Kamar Kawan (demo pricing).
   * - 5% discount for >= 6 months
   * - 10% discount for >= 12 months
   * - Optional monthly add-ons: carParking (+150000/mo), laundry (+125000/mo)
   * - Refundable security deposit: 500000 (fixed demo deposit)
   */
  function estimateRentCost(opts) {
    var monthlyRate = Math.max(0, Number(opts && opts.monthlyRate) || 0);
    var months = Math.max(1, Math.min(24, Math.floor(Number(opts && opts.months) || 1)));
    var addCar = Boolean(opts && opts.addCar);
    var addLaundry = Boolean(opts && opts.addLaundry);
    var deposit = 500000;

    var baseSubtotal = monthlyRate * months;
    var discountRate = 0;
    if (months >= 12) {
      discountRate = 0.10;
    } else if (months >= 6) {
      discountRate = 0.05;
    }
    var discountAmount = Math.round(baseSubtotal * discountRate);
    var addonsTotal = ((addCar ? 150000 : 0) + (addLaundry ? 125000 : 0)) * months;
    var rentTotal = baseSubtotal - discountAmount + addonsTotal;
    var grandTotal = rentTotal + deposit;

    return {
      monthlyRate: monthlyRate,
      months: months,
      baseSubtotal: baseSubtotal,
      discountRate: discountRate,
      discountAmount: discountAmount,
      addonsTotal: addonsTotal,
      deposit: deposit,
      rentTotal: rentTotal,
      grandTotal: grandTotal
    };
  }

  function filterItemsByCategory(items, category) {
    var target = String(category || 'all').toLowerCase();
    if (target === 'all') {
      return items.slice();
    }
    return items.filter(function (item) {
      var cats = String(item.category || '').toLowerCase().split(/\s+/);
      return cats.indexOf(target) !== -1;
    });
  }

  function validateAvailabilityForm(data) {
    var errors = {};
    var name = String((data && data.name) || '').trim();
    var phone = String((data && data.phone) || '').replace(/[^\d+]/g, '');
    var email = String((data && data.email) || '').trim();
    var moveInDate = String((data && data.moveInDate) || '').trim();
    var duration = Number((data && data.duration) || 0);

    if (name.length < 2) {
      errors.name = 'err.name';
    }
    if (phone.length < 9 || phone.length > 16) {
      errors.phone = 'err.phone';
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'err.email';
    }
    if (!moveInDate) {
      errors.moveInDate = 'err.date';
    }
    if (isNaN(duration) || duration < 1 || duration > 24) {
      errors.duration = 'err.duration';
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors
    };
  }

  function buildWhatsAppUrl(phone, message) {
    var cleanPhone = String(phone || DEMO_WA_PHONE).replace(/\D/g, '') || DEMO_WA_PHONE;
    var encoded = encodeURIComponent(String(message || ''));
    return 'https://wa.me/' + cleanPhone + (encoded ? '?text=' + encoded : '');
  }

  return {
    DEMO_WA_PHONE: DEMO_WA_PHONE,
    DEMO_EMAIL: DEMO_EMAIL,
    DEMO_BRAND: DEMO_BRAND,
    normalizeLang: normalizeLang,
    formatIDR: formatIDR,
    estimateRentCost: estimateRentCost,
    filterItemsByCategory: filterItemsByCategory,
    validateAvailabilityForm: validateAvailabilityForm,
    buildWhatsAppUrl: buildWhatsAppUrl
  };
}));
