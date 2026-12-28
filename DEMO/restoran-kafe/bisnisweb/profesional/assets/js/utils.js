/**
 * Lauk Loka — Pure reusable helpers (zero dependencies, browser & Node compatible)
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.LaukLokaUtils = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const DEMO_WA_PHONE = '6281234567890';

  function formatIDR(amount) {
    const safe = Number.isFinite(Number(amount)) ? Math.max(0, Math.round(Number(amount))) : 0;
    return 'Rp ' + safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function calculateDishTotal(basePrice, addonPrices, quantity) {
    const base = Number(basePrice) || 0;
    const addons = Array.isArray(addonPrices)
      ? addonPrices.reduce((sum, price) => sum + (Number(price) || 0), 0)
      : 0;
    const qty = Math.max(1, Math.min(20, parseInt(quantity, 10) || 1));
    return (base + addons) * qty;
  }

  function calculateDrinkPrice(basePrice, size, temp) {
    const base = Number(basePrice) || 0;
    const sizeExtra = size === 'large' ? 8000 : 0;
    const tempExtra = temp === 'iced' ? 3000 : 0;
    return base + sizeExtra + tempExtra;
  }

  function calculateCateringEstimate(pricePerPax, guests, addCanape) {
    const rate = Number(pricePerPax) || 0;
    const count = Math.max(1, parseInt(guests, 10) || 0);
    const canapeExtra = addCanape ? 28000 : 0;
    return (rate + canapeExtra) * count;
  }

  function filterItemsByCategory(items, category) {
    if (!Array.isArray(items)) return [];
    if (!category || category === 'all') return items;
    return items.filter((item) => {
      if (!item || !item.category) return false;
      const cats = String(item.category).split(/\s+/);
      return cats.includes(category);
    });
  }

  function buildWhatsAppUrl(phone, message) {
    const cleanPhone = String(phone || DEMO_WA_PHONE).replace(/[^\d]/g, '') || DEMO_WA_PHONE;
    const encoded = encodeURIComponent(String(message || '').trim());
    return `https://wa.me/${cleanPhone}${encoded ? `?text=${encoded}` : ''}`;
  }

  function validateReservationInput(data) {
    const errors = {};
    const name = String(data?.name || '').trim();
    const phone = String(data?.phone || '').replace(/[^\d+]/g, '');
    const date = String(data?.date || '').trim();
    const time = String(data?.time || '').trim();
    const guests = parseInt(data?.guests, 10);
    const area = String(data?.area || '').trim();

    if (name.length < 2) errors.name = 'name_required';
    if (phone.length < 8) errors.phone = 'phone_invalid';
    if (!date) errors.date = 'date_required';
    if (!time) errors.time = 'time_required';
    if (!Number.isFinite(guests) || guests < 1 || guests > 40) errors.guests = 'guests_invalid';
    if (!area) errors.area = 'area_required';

    return { valid: Object.keys(errors).length === 0, errors };
  }

  function validateCateringInput(data) {
    const errors = {};
    const name = String(data?.name || '').trim();
    const phone = String(data?.phone || '').replace(/[^\d+]/g, '');
    const date = String(data?.date || '').trim();
    const guests = parseInt(data?.guests, 10);
    const pkg = String(data?.pkg || '').trim();

    if (name.length < 2) errors.name = 'name_required';
    if (phone.length < 8) errors.phone = 'phone_invalid';
    if (!date) errors.date = 'date_required';
    if (!Number.isFinite(guests) || guests < 20 || guests > 250) errors.guests = 'catering_guests_invalid';
    if (!pkg) errors.pkg = 'package_required';

    return { valid: Object.keys(errors).length === 0, errors };
  }

  function normalizeLang(lang) {
    return lang === 'en' ? 'en' : 'id';
  }

  return {
    DEMO_WA_PHONE,
    formatIDR,
    calculateDishTotal,
    calculateDrinkPrice,
    calculateCateringEstimate,
    filterItemsByCategory,
    buildWhatsAppUrl,
    validateReservationInput,
    validateCateringInput,
    normalizeLang,
  };
});
