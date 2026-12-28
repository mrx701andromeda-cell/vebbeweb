/**
 * Sorai Pesisir & Kopi — Single-Page Proficient Entry Point
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (window.SoraiI18n) window.SoraiI18n.init();
    if (window.SoraiComponents) window.SoraiComponents.init();
  });
})();
