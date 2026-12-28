/* ==========================================================================
   BUMI JELAJAH — Pure Utility Helpers (UMD Compatible for Browser & Tests)
   ========================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BumiUtils = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DEMO_WA_PHONE = '6281290406565';

  function normalizeLang(value) {
    return value === 'en' ? 'en' : 'id';
  }

  function formatIDR(amount) {
    var num = Math.max(0, Math.round(Number(amount) || 0));
    return 'Rp ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function estimateTripCost(pricePerPax, travelers, options) {
    var base = Math.max(0, Number(pricePerPax) || 0);
    var pax = Math.max(1, Math.min(40, Math.round(Number(travelers) || 1)));
    var opts = options || {};
    var discountRate = 0;
    if (pax >= 10) {
      discountRate = 0.14;
    } else if (pax >= 6) {
      discountRate = 0.08;
    }
    var subtotal = base * pax;
    var discountAmount = Math.round(subtotal * discountRate);
    var privateUpgrade = opts.privateCharter ? 1850000 : 0;
    var photoDoc = opts.photoJournal ? 650000 : 0;
    var total = subtotal - discountAmount + privateUpgrade + photoDoc;
    return {
      travelers: pax,
      subtotal: subtotal,
      discountRate: discountRate,
      discountAmount: discountAmount,
      privateUpgrade: privateUpgrade,
      photoJournal: photoDoc,
      total: total,
    };
  }

  function filterDestinations(items, category) {
    var target = (category || 'all').toLowerCase();
    return items.filter(function (item) {
      if (target === 'all') return true;
      var cats = String(item.category || '').toLowerCase().split(/\s+/);
      return cats.indexOf(target) !== -1;
    });
  }

  function validateInquiryForm(input) {
    var data = input || {};
    var errors = {};
    var name = String(data.name || '').trim();
    var phone = String(data.phone || '').replace(/[^\d+]/g, '');
    var email = String(data.email || '').trim();
    var departureDate = String(data.departureDate || '').trim();
    var travelers = Number(data.travelers);

    if (name.length < 2) errors.name = 'err.name';
    if (phone.length < 8) errors.phone = 'err.phone';
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'err.email';
    if (!departureDate) errors.departureDate = 'err.date';
    if (!Number.isFinite(travelers) || travelers < 1 || travelers > 60) errors.travelers = 'err.pax';

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors,
    };
  }

  function buildWhatsAppUrl(phone, message) {
    var cleaned = String(phone || DEMO_WA_PHONE).replace(/\D/g, '');
    if (!cleaned) cleaned = DEMO_WA_PHONE;
    return 'https://wa.me/' + cleaned + '?text=' + encodeURIComponent(String(message || ''));
  }

  return {
    DEMO_WA_PHONE: DEMO_WA_PHONE,
    normalizeLang: normalizeLang,
    formatIDR: formatIDR,
    estimateTripCost: estimateTripCost,
    filterDestinations: filterDestinations,
    validateInquiryForm: validateInquiryForm,
    buildWhatsAppUrl: buildWhatsAppUrl,
  };
});
