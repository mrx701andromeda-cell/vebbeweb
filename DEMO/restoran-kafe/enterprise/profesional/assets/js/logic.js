/* ==========================================================================
   TEMU RASA — Pure Business & SEO Logic (Works in Browser & Node.js tests)
   ========================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.TemuLogic = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function formatRupiah(amount) {
    var num = Number(amount) || 0;
    return 'Rp ' + Math.round(num).toLocaleString('id-ID');
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function slugify(input) {
    return String(input || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function isRestaurantOpen(hours, nowDate) {
    var d = nowDate && typeof nowDate.getDay === 'function' ? nowDate : new Date();
    var day = d.getDay(); // 0 = Sun
    var minutes = d.getHours() * 60 + d.getMinutes();
    var rule = (hours && hours[day]) || { open: '11:00', close: '22:00', closed: false };
    if (rule.closed) {
      return { isOpen: false, labelId: 'Tutup hari ini', labelEn: 'Closed today', range: '-' };
    }
    var oParts = String(rule.open).split(':').map(Number);
    var cParts = String(rule.close).split(':').map(Number);
    var openMin = oParts[0] * 60 + (oParts[1] || 0);
    var closeMin = cParts[0] * 60 + (cParts[1] || 0);
    var open = minutes >= openMin && minutes < closeMin;
    return {
      isOpen: open,
      labelId: open ? 'Buka sekarang' : 'Sedang tutup',
      labelEn: open ? 'Open now' : 'Currently closed',
      range: rule.open + ' – ' + rule.close,
    };
  }

  function generateCode(prefix, dateObj) {
    var d = dateObj && typeof dateObj.getFullYear === 'function' ? dateObj : new Date();
    var yy = String(d.getFullYear()).slice(-2);
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    var rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return prefix + '-' + yy + mm + dd + '-' + rand;
  }

  function checkBookingConflict(existing, candidate) {
    if (!Array.isArray(existing) || !candidate) return { conflict: false, reason: '' };
    var active = existing.filter(function (r) {
      return r.status !== 'Batal' && r.status !== 'Dibatalkan' && !r.deleted;
    });
    for (var i = 0; i < active.length; i++) {
      var r = active[i];
      if (
        r.date === candidate.date &&
        r.time === candidate.time &&
        String(r.areaId || r.area) === String(candidate.areaId || candidate.area)
      ) {
        return {
          conflict: true,
          reason:
            'Slot ' +
            candidate.date +
            ' pukul ' +
            candidate.time +
            ' di area tersebut sudah terisi (' +
            r.code +
            '). Silakan pilih jam atau area lain.',
        };
      }
    }
    return { conflict: false, reason: '' };
  }

  function calculateCartTotal(cartItems) {
    if (!Array.isArray(cartItems)) return { subtotal: 0, service: 0, total: 0, count: 0 };
    var subtotal = 0;
    var count = 0;
    for (var i = 0; i < cartItems.length; i++) {
      var it = cartItems[i];
      var qty = Math.max(0, Number(it.qty) || 0);
      var unit = Number(it.price) || 0;
      subtotal += unit * qty;
      count += qty;
    }
    var service = Math.round(subtotal * 0.05);
    return { subtotal: subtotal, service: service, total: subtotal + service, count: count };
  }

  function calculateCateringEstimate(packagePrice, guests, extrasTotal) {
    var g = Math.max(10, Number(guests) || 0);
    var p = Number(packagePrice) || 0;
    var e = Number(extrasTotal) || 0;
    var base = g * p;
    var total = base + e;
    return { guests: g, base: base, extras: e, total: total, deposit50: Math.round(total * 0.5) };
  }

  function buildWhatsAppUrl(phone, message) {
    var clean = String(phone || '').replace(/[^\d]/g, '');
    return 'https://wa.me/' + clean + '?text=' + encodeURIComponent(String(message || ''));
  }

  function calculateSeoAudit(page) {
    var issues = [];
    var passed = [];
    var score = 0;
    var title = String(page.title || '').trim();
    var desc = String(page.description || '').trim();
    var kw = String(page.focusKeyword || '').trim().toLowerCase();
    var canonical = String(page.canonical || '').trim();
    var ogImage = String(page.ogImage || '').trim();
    var schemaType = String(page.schemaType || '').trim();

    if (title.length >= 30 && title.length <= 65) {
      score += 20;
      passed.push('Panjang judul ideal (' + title.length + ' karakter)');
    } else {
      issues.push('Judul sebaiknya 30–65 karakter (saat ini ' + title.length + ').');
    }

    if (desc.length >= 115 && desc.length <= 165) {
      score += 20;
      passed.push('Meta description ideal (' + desc.length + ' karakter)');
    } else {
      issues.push('Meta description sebaiknya 115–165 karakter (saat ini ' + desc.length + ').');
    }

    if (kw && title.toLowerCase().indexOf(kw) !== -1) {
      score += 18;
      passed.push('Kata kunci utama hadir di judul halaman');
    } else if (kw) {
      issues.push('Sisipkan kata kunci "' + kw + '" ke dalam judul.');
    }

    if (kw && desc.toLowerCase().indexOf(kw) !== -1) {
      score += 14;
      passed.push('Kata kunci utama hadir di meta description');
    } else if (kw) {
      issues.push('Sisipkan kata kunci "' + kw + '" ke dalam deskripsi.');
    }

    if (canonical && canonical.indexOf('http') === 0) {
      score += 10;
      passed.push('URL canonical valid');
    } else {
      issues.push('URL canonical belum valid.');
    }

    if (ogImage) {
      score += 10;
      passed.push('Gambar OpenGraph / sosial media tersedia');
    } else {
      issues.push('Tambahkan gambar OpenGraph agar preview tautan rapi.');
    }

    if (schemaType) {
      score += 8;
      passed.push('Schema.org JSON-LD aktif (' + schemaType + ')');
    } else {
      issues.push('Pilih tipe Schema Markup untuk halaman ini.');
    }

    var grade = score >= 90 ? 'Sangat Baik' : score >= 75 ? 'Baik' : 'Perlu Optimasi';
    return { score: Math.min(100, score), grade: grade, passed: passed, issues: issues };
  }

  function escapeCsvCell(value) {
    var str = String(value == null ? '' : value);
    // Prevent CSV formula injection
    if (/^[=+\-@\t\r]/.test(str)) {
      str = "'" + str;
    }
    if (/[",\n\r]/.test(str)) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  }

  function generateCsv(headers, rows) {
    var headLine = headers.map(escapeCsvCell).join(',');
    var bodyLines = rows.map(function (row) {
      return row.map(escapeCsvCell).join(',');
    });
    return '\uFEFF' + [headLine].concat(bodyLines).join('\n');
  }

  function generateSitemapXml(siteUrl, seoPages) {
    var base = String(siteUrl || 'https://temurasa-demo.example').replace(/\/+$/, '');
    var today = new Date().toISOString().slice(0, 10);
    var urls = (seoPages || [])
      .map(function (p) {
        var path = p.path === '/' ? '/' : '/' + String(p.path || '').replace(/^\/+/, '');
        return [
          '  <url>',
          '    <loc>' + base + path + '</loc>',
          '    <lastmod>' + today + '</lastmod>',
          '    <changefreq>' + (p.path === '/' ? 'weekly' : 'monthly') + '</changefreq>',
          '    <priority>' + (p.path === '/' ? '1.0' : p.path.indexOf('menu') !== -1 || p.path.indexOf('reservasi') !== -1 ? '0.9' : '0.8') + '</priority>',
          '  </url>',
        ].join('\n');
      })
      .join('\n');
    return [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      urls,
      '</urlset>',
    ].join('\n');
  }

  function generateRobotsTxt(siteUrl) {
    var base = String(siteUrl || 'https://temurasa-demo.example').replace(/\/+$/, '');
    return [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin/',
      'Disallow: /database/',
      '',
      'Sitemap: ' + base + '/sitemap.xml',
    ].join('\n');
  }

  return {
    formatRupiah: formatRupiah,
    escapeHtml: escapeHtml,
    slugify: slugify,
    isRestaurantOpen: isRestaurantOpen,
    generateCode: generateCode,
    checkBookingConflict: checkBookingConflict,
    calculateCartTotal: calculateCartTotal,
    calculateCateringEstimate: calculateCateringEstimate,
    buildWhatsAppUrl: buildWhatsAppUrl,
    calculateSeoAudit: calculateSeoAudit,
    escapeCsvCell: escapeCsvCell,
    generateCsv: generateCsv,
    generateSitemapXml: generateSitemapXml,
    generateRobotsTxt: generateRobotsTxt,
  };
});
