/* =====================================================================
 * RUPA PILIHAN — PUBLIC INTERACTIVE ENGINE
 * Features: Bilingual ID/EN, Dark/Light Theme, Megamenu, Search,
 * Flying-Product-to-Cart Animation, Cart Drawer, Promo Validation,
 * WhatsApp Checkout, Order/Resi Lookup, Favorites, Compare (max 3),
 * Lightbox, Lazy Video Facades, FAQ Accordion, Scroll Reveal.
 * ===================================================================== */
(function () {
  const CART_KEY = 'rupa_pilihan_cart_v1';
  const FAV_KEY = 'rupa_pilihan_fav_v1';
  const CMP_KEY = 'rupa_pilihan_cmp_v1';
  const LANG_KEY = 'rupa_pilihan_lang';
  const THEME_KEY = 'rupa_pilihan_theme';

  const isInPages = window.location.pathname.includes('/pages/');
  const basePath = isInPages ? '../' : '';
  const pagesPath = isInPages ? '' : 'pages/';

  function getLang() {
    try { return localStorage.getItem(LANG_KEY) || 'id'; } catch (e) { return 'id'; }
  }
  function setLang(l) {
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
  }
  function getTheme() {
    try { return localStorage.getItem(THEME_KEY) || 'light'; } catch (e) { return 'light'; }
  }
  function setTheme(t) {
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', t === 'dark');
    }
  }
  // Apply saved theme immediately
  if (typeof document !== 'undefined') setTheme(getTheme());

  function readJSON(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  /* Pure calculation helpers (also tested directly via node:test) */
  function formatIDR(amount) {
    const n = Math.round(Number(amount) || 0);
    return 'Rp' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function validatePromo(codeInput, subtotal, promos) {
    const code = String(codeInput || '').trim().toUpperCase();
    if (!code) return { valid: false, discount: 0, code: '', message: '' };
    const found = (promos || []).find((p) => p.active && String(p.code).toUpperCase() === code);
    if (!found) {
      return { valid: false, discount: 0, code, message: getLang() === 'en' ? 'Promo code not found or inactive.' : 'Kode promo tidak ditemukan atau tidak aktif.' };
    }
    if (subtotal < Number(found.minSubtotal || 0)) {
      return {
        valid: false,
        discount: 0,
        code,
        message: getLang() === 'en'
          ? `Minimum order ${formatIDR(found.minSubtotal)} required.`
          : `Minimal belanja ${formatIDR(found.minSubtotal)}.`
      };
    }
    const rawDiscount = found.type === 'fixed'
      ? Number(found.value || 0)
      : Math.round(subtotal * (Number(found.value || 0) / 100));
    const discount = Math.min(rawDiscount, subtotal);
    return { valid: true, discount, code: found.code, promo: found, message: getLang() === 'en' ? `Promo ${found.code} applied.` : `Promo ${found.code} aktif.` };
  }

  function calculateCartTotals(items, promoCode, promos) {
    const subtotal = (items || []).reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 0), 0);
    const totalQty = (items || []).reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    const promoResult = validatePromo(promoCode, subtotal, promos);
    const discount = promoResult.valid ? promoResult.discount : 0;
    return {
      subtotal,
      discount,
      total: Math.max(0, subtotal - discount),
      totalQty,
      promoResult
    };
  }

  function getProductStockState(product) {
    const stock = Number(product && product.stock || 0);
    const threshold = Number(product && product.lowStockThreshold || 5);
    if (stock <= 0) return 'out';
    if (stock <= threshold) return 'low';
    return 'ok';
  }

  function findOrderByCode(codeInput, orders) {
    const code = String(codeInput || '').trim().toUpperCase();
    if (!code) return null;
    return (orders || []).find((o) => String(o.code).toUpperCase() === code) || null;
  }

  window.RupaPilihanCalc = {
    formatIDR,
    validatePromo,
    calculateCartTotals,
    getProductStockState,
    findOrderByCode
  };

  if (typeof document === 'undefined') return;

  function t(idText, enText) {
    return getLang() === 'en' ? enText : idText;
  }

  function showToast(msg) {
    let wrap = document.getElementById('rp-toasts');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'rp-toasts';
      wrap.className = 'toast-container';
      wrap.setAttribute('role', 'status');
      wrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.remove(); }, 3200);
  }

  /* Flying product animation toward cart icon */
  function flyToCart(imgEl) {
    const target = document.getElementById('rp-cart-trigger');
    if (!target) return;
    const badge = document.getElementById('rp-cart-badge');
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !imgEl) {
      if (badge) {
        badge.classList.remove('bump');
        void badge.offsetWidth;
        badge.classList.add('bump');
      }
      return;
    }
    const srcRect = imgEl.getBoundingClientRect();
    const dstRect = target.getBoundingClientRect();
    const ghost = document.createElement('img');
    ghost.src = imgEl.currentSrc || imgEl.src;
    ghost.className = 'flying-product-ghost';
    ghost.style.left = srcRect.left + 'px';
    ghost.style.top = srcRect.top + 'px';
    ghost.style.width = Math.min(srcRect.width, 160) + 'px';
    ghost.style.height = Math.min(srcRect.height, 120) + 'px';
    document.body.appendChild(ghost);

    const dx = dstRect.left + dstRect.width / 2 - (srcRect.left + Math.min(srcRect.width, 160) / 2);
    const dy = dstRect.top + dstRect.height / 2 - (srcRect.top + Math.min(srcRect.height, 120) / 2);

    const anim = ghost.animate(
      [
        { transform: 'translate(0, 0) scale(1)', opacity: 0.95 },
        { transform: `translate(${dx * 0.5}px, ${dy * 0.35 - 60}px) scale(0.55)`, opacity: 0.85 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.14)`, opacity: 0.1 }
      ],
      { duration: 640, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
    anim.onfinish = () => {
      ghost.remove();
      if (badge) {
        badge.classList.remove('bump');
        void badge.offsetWidth;
        badge.classList.add('bump');
      }
    };
  }

  /* Cart Operations */
  function getCart() { return readJSON(CART_KEY, []); }
  function saveCart(items) { writeJSON(CART_KEY, items); updateCartUI(); }

  function addToCart(productId, variantId, qty, sourceImgEl) {
    const db = window.RupaPilihanDB.load();
    const product = db.products.find((p) => p.id === productId);
    if (!product) return;
    const variant = (product.variants || []).find((v) => v.id === variantId) || (product.variants && product.variants[0]);
    const unitPrice = Number(product.price) + Number(variant ? variant.priceDelta : 0);
    const key = `${product.id}__${variant ? variant.id : 'std'}`;
    const items = getCart();
    const existing = items.find((i) => i.key === key);
    if (existing) {
      existing.qty += Math.max(1, Number(qty || 1));
    } else {
      items.push({
        key,
        productId: product.id,
        variantId: variant ? variant.id : 'std',
        sku: variant ? variant.sku : product.sku,
        nameId: product.nameId,
        nameEn: product.nameEn,
        variantName: variant ? variant.name : 'Standar',
        image: product.images[0],
        price: unitPrice,
        qty: Math.max(1, Number(qty || 1))
      });
    }
    saveCart(items);
    flyToCart(sourceImgEl);
    showToast(t(`"${product.nameId}" ditambahkan ke keranjang.`, `"${product.nameEn}" added to cart.`));
  }

  function updateCartQty(key, delta) {
    let items = getCart();
    const item = items.find((i) => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      items = items.filter((i) => i.key !== key);
    }
    saveCart(items);
  }

  function removeCartItem(key) {
    saveCart(getCart().filter((i) => i.key !== key));
  }

  function getFavs() { return readJSON(FAV_KEY, []); }
  function toggleFav(productId) {
    let favs = getFavs();
    if (favs.includes(productId)) {
      favs = favs.filter((id) => id !== productId);
      showToast(t('Dihapus dari daftar favorit.', 'Removed from favorites.'));
    } else {
      favs.push(productId);
      showToast(t('Disimpan ke daftar favorit.', 'Saved to favorites.'));
    }
    writeJSON(FAV_KEY, favs);
    document.querySelectorAll(`[data-fav-id="${productId}"]`).forEach((btn) => {
      btn.classList.toggle('active', favs.includes(productId));
      btn.setAttribute('aria-pressed', favs.includes(productId) ? 'true' : 'false');
    });
  }

  function getCompare() { return readJSON(CMP_KEY, []); }
  function toggleCompare(productId) {
    let cmp = getCompare();
    if (cmp.includes(productId)) {
      cmp = cmp.filter((id) => id !== productId);
    } else {
      if (cmp.length >= 3) {
        showToast(t('Maksimal 3 produk untuk perbandingan.', 'Maximum 3 products can be compared.'));
        return;
      }
      cmp.push(productId);
    }
    writeJSON(CMP_KEY, cmp);
    document.querySelectorAll(`[data-cmp-id="${productId}"]`).forEach((btn) => {
      btn.classList.toggle('active', cmp.includes(productId));
    });
    renderCompareTray();
  }

  function renderCompareTray() {
    let tray = document.getElementById('rp-compare-tray');
    const cmp = getCompare();
    if (!tray) {
      tray = document.createElement('div');
      tray.id = 'rp-compare-tray';
      tray.className = 'compare-tray';
      document.body.appendChild(tray);
    }
    if (!cmp.length) {
      tray.classList.remove('open');
      return;
    }
    const db = window.RupaPilihanDB.load();
    const names = cmp.map((id) => {
      const p = db.products.find((x) => x.id === id);
      return p ? (getLang() === 'en' ? p.nameEn : p.nameId) : id;
    }).join(' · ');
    tray.innerHTML = `
      <div style="font-size:13px;"><strong>${t('Bandingkan', 'Compare')} (${cmp.length}/3):</strong> ${names}</div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-accent btn-sm" id="rp-open-compare">${t('Lihat Tabel', 'View Table')}</button>
        <button class="btn btn-outline btn-sm" style="color:inherit;border-color:rgba(255,255,255,0.35);" id="rp-clear-compare">${t('Bersihkan', 'Clear')}</button>
      </div>
    `;
    tray.classList.add('open');
    tray.querySelector('#rp-open-compare').onclick = openCompareModal;
    tray.querySelector('#rp-clear-compare').onclick = () => {
      writeJSON(CMP_KEY, []);
      document.querySelectorAll('[data-cmp-id]').forEach((b) => b.classList.remove('active'));
      renderCompareTray();
    };
  }

  function openCompareModal() {
    const db = window.RupaPilihanDB.load();
    const items = getCompare().map((id) => db.products.find((x) => x.id === id)).filter(Boolean);
    if (!items.length) return;
    openModal(t('Perbandingan Produk', 'Product Comparison'), `
      <div class="table-wrap">
        <table class="data-table" style="min-width:520px;">
          <thead>
            <tr>
              <th>${t('Spesifikasi', 'Attribute')}</th>
              ${items.map((p) => `<th>${t(p.nameId, p.nameEn)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>${t('Nomor Koleksi', 'Edition')}</strong></td>${items.map((p) => `<td class="font-mono">${p.no}</td>`).join('')}</tr>
            <tr><td><strong>SKU</strong></td>${items.map((p) => `<td class="font-mono">${p.sku}</td>`).join('')}</tr>
            <tr><td><strong>${t('Harga', 'Price')}</strong></td>${items.map((p) => `<td class="font-mono">${formatIDR(p.price)}</td>`).join('')}</tr>
            <tr><td><strong>${t('Material', 'Material')}</strong></td>${items.map((p) => `<td>${t(p.materialId, p.materialEn)}</td>`).join('')}</tr>
            <tr><td><strong>${t('Dimensi', 'Dimensions')}</strong></td>${items.map((p) => `<td>${p.dimensions}</td>`).join('')}</tr>
            <tr><td><strong>${t('Berat', 'Weight')}</strong></td>${items.map((p) => `<td>${p.weight}</td>`).join('')}</tr>
            <tr><td><strong>${t('Stok Contoh', 'Sample Stock')}</strong></td>${items.map((p) => `<td class="font-mono">${p.stock} unit</td>`).join('')}</tr>
          </tbody>
        </table>
      </div>
    `);
  }

  /* Generic Modal */
  function ensureModal() {
    let m = document.getElementById('rp-modal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'rp-modal';
      m.className = 'modal-backdrop';
      m.innerHTML = `
        <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="rp-modal-title">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--line);">
            <h2 id="rp-modal-title" class="font-serif" style="margin:0;font-size:26px;font-weight:400;"></h2>
            <button id="rp-modal-close" class="icon-btn" aria-label="Tutup">&times;</button>
          </div>
          <div id="rp-modal-body"></div>
        </div>
      `;
      m.addEventListener('click', (e) => { if (e.target === m) m.classList.remove('open'); });
      m.querySelector('#rp-modal-close').onclick = () => m.classList.remove('open');
      document.body.appendChild(m);
    }
    return m;
  }

  function openModal(title, html) {
    const m = ensureModal();
    m.querySelector('#rp-modal-title').textContent = title;
    m.querySelector('#rp-modal-body').innerHTML = html;
    m.classList.add('open');
  }

  function openLightbox(src, caption) {
    openModal(caption || t('Pratinjau Galeri', 'Gallery Preview'), `
      <img src="${src}" alt="${caption || ''}" class="lightbox-img" />
      <p class="mono-meta" style="margin:12px 0 0;">${caption || ''}</p>
    `);
  }

  /* Cart Drawer UI */
  let activePromoCode = '';
  function ensureCartDrawer() {
    let wrap = document.getElementById('rp-cart-drawer-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'rp-cart-drawer-wrap';
      wrap.className = 'drawer-backdrop';
      wrap.innerHTML = `
        <aside class="cart-drawer" role="dialog" aria-modal="true" aria-label="Keranjang Belanja">
          <div class="cart-head">
            <h2>${t('Keranjang Belanja', 'Shopping Cart')}</h2>
            <button id="rp-cart-close" class="icon-btn" aria-label="Tutup">&times;</button>
          </div>
          <div id="rp-cart-items" class="cart-items"></div>
          <div id="rp-cart-foot" class="cart-foot"></div>
        </aside>
      `;
      wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.classList.remove('open'); });
      wrap.querySelector('#rp-cart-close').onclick = () => wrap.classList.remove('open');
      document.body.appendChild(wrap);
    }
    return wrap;
  }

  function openCartDrawer() {
    updateCartUI();
    ensureCartDrawer().classList.add('open');
  }

  function updateCartUI() {
    const db = window.RupaPilihanDB.load();
    const items = getCart();
    const totals = calculateCartTotals(items, activePromoCode, db.promos);

    const badge = document.getElementById('rp-cart-badge');
    if (badge) {
      badge.textContent = String(totals.totalQty);
      badge.style.display = totals.totalQty > 0 ? 'inline-flex' : 'none';
    }

    const listEl = document.getElementById('rp-cart-items');
    const footEl = document.getElementById('rp-cart-foot');
    if (!listEl || !footEl) return;

    if (!items.length) {
      listEl.innerHTML = `
        <div style="text-align:center;padding:48px 16px;color:var(--muted);">
          <p class="font-serif" style="font-size:24px;color:var(--ink);margin:0 0 8px;">${t('Keranjang masih kosong', 'Your cart is empty')}</p>
          <p class="small">${t('Tambahkan produk dari katalog untuk melihat estimasi dan checkout ke WhatsApp.', 'Add pieces from the catalog to preview totals and checkout via WhatsApp.')}</p>
          <a href="${pagesPath}katalog-produk.html" class="btn btn-primary btn-sm" style="margin-top:12px;">${t('Jelajahi Katalog', 'Browse Catalog')}</a>
        </div>
      `;
      footEl.innerHTML = '';
      return;
    }

    listEl.innerHTML = items.map((item) => `
      <div class="cart-item">
        <img src="${basePath}assets/images/${item.image}" alt="${t(item.nameId, item.nameEn)}" loading="lazy" />
        <div>
          <p class="cart-item-title">${t(item.nameId, item.nameEn)}</p>
          <p class="cart-item-meta">${item.variantName} · ${item.sku}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <div class="qty-control">
              <button type="button" data-qty-minus="${item.key}" aria-label="Kurangi">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-plus="${item.key}" aria-label="Tambah">+</button>
            </div>
            <span class="font-mono small">${formatIDR(item.price * item.qty)}</span>
            <button type="button" data-rm="${item.key}" class="xs muted" style="text-decoration:underline;">${t('Hapus', 'Remove')}</button>
          </div>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-qty-minus]').forEach((b) => b.onclick = () => updateCartQty(b.dataset.qtyMinus, -1));
    listEl.querySelectorAll('[data-qty-plus]').forEach((b) => b.onclick = () => updateCartQty(b.dataset.qtyPlus, 1));
    listEl.querySelectorAll('[data-rm]').forEach((b) => b.onclick = () => removeCartItem(b.dataset.rm));

    footEl.innerHTML = `
      <div style="display:flex;gap:8px;">
        <input id="rp-promo-input" class="input" style="min-height:38px;" type="text" placeholder="${t('Kode promo (mis. RUPA10)', 'Promo code (e.g. RUPA10)')}" value="${activePromoCode}" />
        <button type="button" id="rp-promo-apply" class="btn btn-outline btn-sm">${t('Pakai', 'Apply')}</button>
      </div>
      ${totals.promoResult.message ? `<p class="xs" style="margin:0;color:${totals.promoResult.valid ? 'var(--success)' : 'var(--danger)'};">${totals.promoResult.message}</p>` : ''}
      <div class="summary-line"><span>${t('Subtotal', 'Subtotal')}</span><span class="font-mono">${formatIDR(totals.subtotal)}</span></div>
      ${totals.discount > 0 ? `<div class="summary-line" style="color:var(--success);"><span>${t('Diskon', 'Discount')} (${totals.promoResult.code})</span><span class="font-mono">-${formatIDR(totals.discount)}</span></div>` : ''}
      <div class="summary-line total"><span>${t('Estimasi Total', 'Estimated Total')}</span><span>${formatIDR(totals.total)}</span></div>
      <div class="field" style="margin:4px 0 0;">
        <input id="rp-wa-name" class="input" style="min-height:38px;" type="text" placeholder="${t('Nama lengkap penerima', 'Recipient full name')}" />
      </div>
      <div class="field" style="margin:0;">
        <input id="rp-wa-city" class="input" style="min-height:38px;" type="text" placeholder="${t('Kota tujuan pengiriman', 'Shipping city')}" />
      </div>
      <button type="button" id="rp-checkout-wa" class="btn btn-primary btn-block">${t('Checkout via WhatsApp', 'Checkout via WhatsApp')}</button>
      <p class="xs muted" style="margin:0;text-align:center;">${t('Pembayaran dikonfirmasi manual oleh admin (DEMO).', 'Payment is confirmed manually by admin (DEMO).')}</p>
    `;

    footEl.querySelector('#rp-promo-apply').onclick = () => {
      activePromoCode = footEl.querySelector('#rp-promo-input').value.trim().toUpperCase();
      updateCartUI();
    };
    footEl.querySelector('#rp-checkout-wa').onclick = () => {
      const name = footEl.querySelector('#rp-wa-name').value.trim() || 'Tamu Demo';
      const city = footEl.querySelector('#rp-wa-city').value.trim() || 'Jakarta';
      const latestDb = window.RupaPilihanDB.load();
      const orderNum = String(latestDb.orders.length + 1).padStart(3, '0');
      const code = `RP-2026-${orderNum}`;
      const summary = items.map((i) => `${i.qty}× ${i.nameId} (${i.variantName})`).join(', ');
      const newOrder = {
        code,
        customer: name,
        phone: '-',
        city,
        itemsSummary: summary,
        subtotal: totals.subtotal,
        discount: totals.discount,
        total: totals.total,
        promo: totals.promoResult.valid ? totals.promoResult.code : '',
        status: 'Pesanan',
        courier: 'Menunggu konfirmasi',
        resi: '-',
        date: new Date().toISOString().slice(0, 10),
        notes: 'Checkout dari keranjang website (DEMO).'
      };
      latestDb.orders.unshift(newOrder);
      window.RupaPilihanDB.save(latestDb);
      window.RupaPilihanDB.addLog(`Pesanan baru ${code} (${formatIDR(totals.total)}) dari ${name}.`, 'Website');

      const waLines = [
        `Halo Rupa Pilihan, saya ingin memesan:`,
        `Kode Pesanan: ${code}`,
        `Nama: ${name} (${city})`,
        '',
        ...items.map((i) => `- ${i.qty}× ${i.nameId} [${i.variantName} / ${i.sku}] = ${formatIDR(i.price * i.qty)}`),
        '',
        `Subtotal: ${formatIDR(totals.subtotal)}`,
        totals.discount > 0 ? `Promo (${totals.promoResult.code}): -${formatIDR(totals.discount)}` : '',
        `Estimasi Total: ${formatIDR(totals.total)}`
      ].filter(Boolean).join('\n');

      const waUrl = `https://wa.me/${latestDb.settings.whatsapp}?text=${encodeURIComponent(waLines)}`;
      saveCart([]);
      activePromoCode = '';
      ensureCartDrawer().classList.remove('open');
      openModal(t('Pesanan Dicatat (DEMO)', 'Order Recorded (DEMO)'), `
        <p>${t('Pesanan Anda tersimpan dengan kode:', 'Your order has been saved with code:')}</p>
        <p class="font-mono" style="font-size:22px;font-weight:600;color:var(--brand);margin:8px 0 16px;">${code}</p>
        <p class="small muted">${t('Silakan lanjutkan ke WhatsApp untuk konfirmasi stok, ongkos kirim, dan transfer manual.', 'Please proceed to WhatsApp to confirm stock, shipping, and manual transfer.')}</p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px;">
          <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-primary">${t('Kirim Rincian ke WhatsApp', 'Send Details on WhatsApp')}</a>
          <a href="${pagesPath}kontak-pemesanan.html?track=${code}" class="btn btn-outline">${t('Cek Status Pesanan', 'Track Order')}</a>
        </div>
      `);
    };
  }

  /* Header, Footer, Mobile Drawer & Bottom Bar */
  function buildShell() {
    const db = window.RupaPilihanDB.load();
    const s = db.settings;
    const path = window.location.pathname;
    const isActive = (name) => path.endsWith('/' + name) || (name === 'index.html' && (path.endsWith('/site/') || path.endsWith('/site/index.html')));

    const headerMount = document.getElementById('site-header');
    if (headerMount) {
      headerMount.innerHTML = `
        <div class="announcement-bar" id="rp-announcement">
          <span>${t(s.announcementId, s.announcementEn)} <a href="${basePath}${s.announcementLink}">${t('Lihat Promo', 'View Promo')}</a></span>
          <button type="button" class="announcement-close" id="rp-ann-close" aria-label="${t('Tutup pengumuman', 'Close announcement')}">&times;</button>
        </div>
        <header class="site-header">
          <a href="#main-content" class="skip-link">${t('Lewati ke konten utama', 'Skip to main content')}</a>
          <div class="container header-inner">
            <a href="${basePath}index.html" class="brand-link" aria-label="Rupa Pilihan">
              <img src="${basePath}assets/icons/rupa-pilihan-mark.svg" alt="Logo Rupa Pilihan" class="brand-logo logo-light" width="32" height="32" />
              <img src="${basePath}assets/icons/rupa-pilihan-mark-dark.svg" alt="Logo Rupa Pilihan" class="brand-logo logo-dark" width="32" height="32" />
              <span class="brand-name">${s.brandName}</span>
            </a>
            <nav class="main-nav" aria-label="${t('Navigasi utama', 'Main navigation')}">
              <div class="nav-item">
                <button type="button" class="nav-trigger ${isActive('katalog-produk.html') || isActive('kategori-produk.html') || isActive('koleksi-varian.html') ? 'active' : ''}">${t('Koleksi', 'Collections')} <span aria-hidden="true">▾</span></button>
                <div class="mega-panel">
                  <div>
                    <p class="mega-col-title">${t('Belanja & Kurasi', 'Shop & Curation')}</p>
                    <ul class="mega-list">
                      <li><a href="${pagesPath}katalog-produk.html"><strong>${t('Katalog Produk', 'Product Catalog')}</strong><span>${t('Filter kategori, harga & stok', 'Filter by category, price & stock')}</span></a></li>
                      <li><a href="${pagesPath}kategori-produk.html"><strong>${t('Kategori Produk', 'Product Categories')}</strong><span>${t('Keramik, jati, lampu, aroma & linen', 'Ceramics, teak, lighting, scent & linen')}</span></a></li>
                      <li><a href="${pagesPath}produk-unggulan.html"><strong>${t('Produk Unggulan', 'Featured Pieces')}</strong><span>${t('Pilihan kurator & terlaris', 'Curator picks & bestsellers')}</span></a></li>
                      <li><a href="${pagesPath}koleksi-varian.html"><strong>${t('Koleksi & Varian', 'Collections & Variants')}</strong><span>${t('Palet warna, ukuran & bahan', 'Colors, sizes & materials')}</span></a></li>
                    </ul>
                  </div>
                  <div>
                    <p class="mega-col-title">${t('Eksplorasi Brand', 'Explore Brand')}</p>
                    <ul class="mega-list">
                      <li><a href="${pagesPath}tentang-brand.html"><strong>${t('Tentang Brand', 'About Brand')}</strong><span>${t('Cerita & filosofi kemasan', 'Story & packaging craft')}</span></a></li>
                      <li><a href="${pagesPath}galeri-produk.html"><strong>${t('Galeri Produk', 'Product Gallery')}</strong><span>${t('Foto ruang & 3 video proses', 'Lookbook & 3 process films')}</span></a></li>
                      <li><a href="${pagesPath}detail-produk.html"><strong>${t('Contoh Detail Produk', 'Sample Product Detail')}</strong><span>${t('Zoom foto, varian & spesifikasi', 'Zoom, variants & specs')}</span></a></li>
                    </ul>
                  </div>
                </div>
              </div>
              <div class="nav-item">
                <button type="button" class="nav-trigger ${isActive('panduan-pemesanan.html') || isActive('pengiriman-pengembalian.html') || isActive('faq.html') ? 'active' : ''}">${t('Panduan', 'Guides')} <span aria-hidden="true">▾</span></button>
                <div class="mega-panel">
                  <div>
                    <p class="mega-col-title">${t('Layanan Pembelian', 'Buying Help')}</p>
                    <ul class="mega-list">
                      <li><a href="${pagesPath}panduan-pemesanan.html"><strong>${t('Panduan Pemesanan', 'How to Order')}</strong><span>${t('Langkah pilih hingga konfirmasi', 'Selection to manual confirmation')}</span></a></li>
                      <li><a href="${pagesPath}pengiriman-pengembalian.html"><strong>${t('Pengiriman & Retur', 'Shipping & Returns')}</strong><span>${t('Area kirim, kemasan & garansi', 'Zones, crating & return policy')}</span></a></li>
                      <li><a href="${pagesPath}faq.html"><strong>FAQ</strong><span>${t('Pertanyaan umum stok & resi', 'Common stock & tracking questions')}</span></a></li>
                    </ul>
                  </div>
                  <div>
                    <p class="mega-col-title">${t('Bacaan & Perawatan', 'Care Journal')}</p>
                    <ul class="mega-list">
                      <li><a href="${pagesPath}panduan-artikel.html"><strong>${t('Panduan & Artikel', 'Guides & Journal')}</strong><span>${t('Perawatan keramik, kayu & linen', 'Ceramic, wood & linen care')}</span></a></li>
                    </ul>
                  </div>
                </div>
              </div>
              <a href="${pagesPath}promo-penawaran.html" class="nav-link ${isActive('promo-penawaran.html') ? 'active' : ''}">${t('Promo', 'Promos')}</a>
              <a href="${pagesPath}ulasan-pelanggan.html" class="nav-link ${isActive('ulasan-pelanggan.html') ? 'active' : ''}">${t('Ulasan', 'Reviews')}</a>
              <a href="${pagesPath}kontak-pemesanan.html" class="nav-link ${isActive('kontak-pemesanan.html') ? 'active' : ''}">${t('Kontak', 'Contact')}</a>
            </nav>
            <div class="header-actions">
              <button type="button" class="icon-btn header-search-btn" id="rp-search-trigger" aria-label="${t('Cari produk', 'Search products')}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
              </button>
              <button type="button" class="icon-btn" id="rp-cart-trigger" aria-label="${t('Buka keranjang belanja', 'Open shopping cart')}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>
                <span class="cart-badge" id="rp-cart-badge" style="display:none;">0</span>
              </button>
              <button type="button" class="lang-btn" id="rp-lang-toggle" aria-label="Ganti bahasa">${getLang().toUpperCase()}</button>
              <button type="button" class="icon-btn" id="rp-theme-toggle" aria-label="${t('Ganti mode gelap atau terang', 'Toggle dark mode')}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>
              </button>
              <a href="${basePath}admin/login.html" class="header-admin-btn">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="11" width="16" height="9" rx="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
                <span>ADMIN</span>
              </a>
              <a href="${pagesPath}katalog-produk.html" class="btn btn-primary btn-sm header-cta">${t('Belanja', 'Shop')}</a>
              <button type="button" class="icon-btn mobile-menu-btn" id="rp-mobile-open" aria-label="${t('Buka menu', 'Open menu')}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
              </button>
            </div>
          </div>
        </header>
      `;
      const annClose = document.getElementById('rp-ann-close');
      if (annClose) annClose.onclick = () => { document.getElementById('rp-announcement').style.display = 'none'; };
      document.getElementById('rp-cart-trigger').onclick = openCartDrawer;
      document.getElementById('rp-theme-toggle').onclick = () => { setTheme(getTheme() === 'dark' ? 'light' : 'dark'); };
      document.getElementById('rp-lang-toggle').onclick = () => { setLang(getLang() === 'id' ? 'en' : 'id'); window.location.reload(); };
      document.getElementById('rp-search-trigger').onclick = openSearchModal;
      document.getElementById('rp-mobile-open').onclick = openMobileDrawer;
    }

    const footerMount = document.getElementById('site-footer');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <a href="${basePath}index.html" class="brand-link" style="margin-bottom:12px;">
                  <img src="${basePath}assets/icons/rupa-pilihan-mark.svg" alt="Logo Rupa Pilihan" class="brand-logo logo-light" width="32" height="32" />
                  <img src="${basePath}assets/icons/rupa-pilihan-mark-dark.svg" alt="Logo Rupa Pilihan" class="brand-logo logo-dark" width="32" height="32" />
                  <span class="brand-name">${s.brandName}</span>
                </a>
                <p class="small muted" style="max-width:34ch;margin:8px 0 0;">${t(s.taglineId, s.taglineEn)}. ${t('Seluruh harga, stok, alamat, dan ulasan merupakan data contoh demonstrasi.', 'All prices, stock, addresses, and reviews are demonstration sample data.')}</p>
              </div>
              <div class="footer-col">
                <h4>${t('Katalog', 'Catalog')}</h4>
                <ul>
                  <li><a href="${pagesPath}kategori-produk.html">${t('Kategori Produk', 'Categories')}</a></li>
                  <li><a href="${pagesPath}katalog-produk.html">${t('Katalog Produk', 'All Products')}</a></li>
                  <li><a href="${pagesPath}detail-produk.html">${t('Detail Produk', 'Product Detail')}</a></li>
                  <li><a href="${pagesPath}koleksi-varian.html">${t('Koleksi & Varian', 'Collections & Variants')}</a></li>
                  <li><a href="${pagesPath}produk-unggulan.html">${t('Produk Unggulan', 'Featured')}</a></li>
                </ul>
              </div>
              <div class="footer-col">
                <h4>${t('Brand & Info', 'Brand & Info')}</h4>
                <ul>
                  <li><a href="${pagesPath}tentang-brand.html">${t('Tentang Brand', 'About Brand')}</a></li>
                  <li><a href="${pagesPath}galeri-produk.html">${t('Galeri Produk', 'Gallery')}</a></li>
                  <li><a href="${pagesPath}ulasan-pelanggan.html">${t('Ulasan Pelanggan', 'Reviews')}</a></li>
                  <li><a href="${pagesPath}panduan-artikel.html">${t('Panduan & Artikel', 'Guides & Journal')}</a></li>
                  <li><a href="${pagesPath}promo-penawaran.html">${t('Promo & Penawaran', 'Promos')}</a></li>
                </ul>
              </div>
              <div class="footer-col">
                <h4>${t('Layanan', 'Support')}</h4>
                <ul>
                  <li><a href="${pagesPath}panduan-pemesanan.html">${t('Panduan Pemesanan', 'How to Order')}</a></li>
                  <li><a href="${pagesPath}pengiriman-pengembalian.html">${t('Pengiriman & Retur', 'Shipping & Returns')}</a></li>
                  <li><a href="${pagesPath}faq.html">FAQ</a></li>
                  <li><a href="${pagesPath}kontak-pemesanan.html">${t('Kontak & Cek Resi', 'Contact & Tracking')}</a></li>
                  <li><a href="${basePath}admin/login.html">${t('Panel Admin (Demo)', 'Admin Panel (Demo)')}</a></li>
                </ul>
              </div>
              <div class="footer-col">
                <h4>${t('Galeri & Kontak', 'Gallery & Contact')}</h4>
                <p class="small muted" style="margin:0 0 6px;">${s.address}</p>
                <p class="small muted" style="margin:0 0 6px;">${s.phone}</p>
                <p class="small muted" style="margin:0 0 6px;">${s.email}</p>
                <p class="xs muted" style="margin:0;">${s.hours}</p>
              </div>
            </div>
            <div class="footer-bottom">
              <span>&copy; 2026 ${s.brandName} (${t('Contoh Demonstrasi', 'Demo Sample')})</span>
              <div style="display:flex;gap:16px;">
                <a href="https://instagram.com/contoh-rupapilihan" target="_blank" rel="noopener">Instagram</a>
                <a href="https://pinterest.com/contoh-rupapilihan" target="_blank" rel="noopener">Pinterest</a>
                <a href="https://youtube.com/@contoh-rupapilihan" target="_blank" rel="noopener">YouTube</a>
              </div>
            </div>
          </div>
        </footer>
        <div class="floating-stack">
          <button type="button" class="float-btn" id="rp-back-top" aria-label="${t('Kembali ke atas', 'Back to top')}">↑</button>
          <button type="button" class="float-btn float-wa" id="rp-wa-toggle" aria-label="WhatsApp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z"/></svg>
          </button>
        </div>
        <div class="wa-menu" id="rp-wa-menu">
          <a href="https://wa.me/${s.whatsapp}?text=${encodeURIComponent('Halo Rupa Pilihan, saya ingin bertanya tentang stok produk.')}" target="_blank" rel="noopener">
            <strong>${t('Layanan Pesanan & Stok', 'Orders & Stock')}</strong>
            <span class="xs muted">${t('Konfirmasi varian & resi', 'Variant & tracking help')}</span>
          </a>
          <a href="https://wa.me/${s.whatsappCorp}?text=${encodeURIComponent('Halo Rupa Pilihan, saya tertarik dengan pesanan hampers/korporasi.')}" target="_blank" rel="noopener">
            <strong>${t('Hampers & Korporasi', 'Corporate Gifting')}</strong>
            <span class="xs muted">${t('Bundling & kartu ucapan', 'Custom bundles & notes')}</span>
          </a>
        </div>
        <nav class="mobile-bottom-bar" aria-label="${t('Aksi cepat HP', 'Mobile quick actions')}">
          <a href="https://wa.me/${s.whatsapp}" target="_blank" rel="noopener"><span>WA</span></a>
          <a href="tel:${s.phone.replace(/[^+\d]/g, '')}"><span>${t('Telepon', 'Call')}</span></a>
          <a href="${pagesPath}kontak-pemesanan.html#lokasi"><span>${t('Lokasi', 'Map')}</span></a>
          <button type="button" id="rp-mobile-cart-btn"><span>${t('Keranjang', 'Cart')}</span></button>
        </nav>
      `;
      document.getElementById('rp-back-top').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
      const waBtn = document.getElementById('rp-wa-toggle');
      const waMenu = document.getElementById('rp-wa-menu');
      waBtn.onclick = () => waMenu.classList.toggle('open');
      const mobCart = document.getElementById('rp-mobile-cart-btn');
      if (mobCart) mobCart.onclick = openCartDrawer;
    }
  }

  function openMobileDrawer() {
    let drawer = document.getElementById('rp-mobile-drawer');
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.id = 'rp-mobile-drawer';
      drawer.className = 'mobile-drawer';
      drawer.innerHTML = `
        <div class="mobile-drawer-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong class="brand-name">Rupa Pilihan</strong>
            <button type="button" class="icon-btn" id="rp-mobile-close">&times;</button>
          </div>
          <ul class="mobile-nav-list">
            <li><a href="${basePath}index.html">${t('Beranda Brand', 'Home')}<span>→</span></a></li>
            <li><a href="${pagesPath}tentang-brand.html">${t('Tentang Brand', 'About Brand')}<span>→</span></a></li>
            <li><a href="${pagesPath}kategori-produk.html">${t('Kategori Produk', 'Categories')}<span>→</span></a></li>
            <li><a href="${pagesPath}katalog-produk.html">${t('Katalog Produk', 'Catalog')}<span>→</span></a></li>
            <li><a href="${pagesPath}koleksi-varian.html">${t('Koleksi & Varian', 'Collections')}<span>→</span></a></li>
            <li><a href="${pagesPath}produk-unggulan.html">${t('Produk Unggulan', 'Featured')}<span>→</span></a></li>
            <li><a href="${pagesPath}promo-penawaran.html">${t('Promo & Penawaran', 'Promos')}<span>→</span></a></li>
            <li><a href="${pagesPath}galeri-produk.html">${t('Galeri Produk', 'Gallery')}<span>→</span></a></li>
            <li><a href="${pagesPath}ulasan-pelanggan.html">${t('Ulasan Pelanggan', 'Reviews')}<span>→</span></a></li>
            <li><a href="${pagesPath}panduan-pemesanan.html">${t('Panduan Pemesanan', 'How to Order')}<span>→</span></a></li>
            <li><a href="${pagesPath}pengiriman-pengembalian.html">${t('Pengiriman & Retur', 'Shipping')}<span>→</span></a></li>
            <li><a href="${pagesPath}panduan-artikel.html">${t('Panduan & Artikel', 'Journal')}<span>→</span></a></li>
            <li><a href="${pagesPath}faq.html">FAQ<span>→</span></a></li>
            <li><a href="${pagesPath}kontak-pemesanan.html">${t('Kontak & Cek Resi', 'Contact & Tracking')}<span>→</span></a></li>
          </ul>
          <div style="display:grid;gap:8px;margin-top:auto;">
            <button type="button" class="btn btn-outline btn-block" id="rp-mob-lang">${t('Ganti ke English (EN)', 'Switch to Bahasa (ID)')}</button>
            <a href="${basePath}admin/login.html" class="btn btn-accent btn-block">${t('Masuk Panel Admin', 'Open Admin Panel')}</a>
          </div>
        </div>
      `;
      drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.classList.remove('open'); });
      drawer.querySelector('#rp-mobile-close').onclick = () => drawer.classList.remove('open');
      drawer.querySelector('#rp-mob-lang').onclick = () => { setLang(getLang() === 'id' ? 'en' : 'id'); window.location.reload(); };
      document.body.appendChild(drawer);
    }
    drawer.classList.add('open');
  }

  function openSearchModal() {
    const db = window.RupaPilihanDB.load();
    openModal(t('Cari Katalog & Panduan', 'Search Catalog & Guides'), `
      <input id="rp-global-search" class="input" type="search" placeholder="${t('Ketik nama produk, SKU, material, atau artikel...', 'Type product name, SKU, material, or article...')}" autofocus />
      <div id="rp-search-results" style="display:grid;gap:8px;margin-top:14px;"></div>
    `);
    const input = document.getElementById('rp-global-search');
    const results = document.getElementById('rp-search-results');
    const render = (q) => {
      const term = q.trim().toLowerCase();
      const prods = db.products.filter((p) => !term || `${p.nameId} ${p.nameEn} ${p.sku} ${p.materialId} ${p.category}`.toLowerCase().includes(term));
      const arts = db.articles.filter((a) => term && `${a.titleId} ${a.titleEn} ${a.excerptId}`.toLowerCase().includes(term));
      results.innerHTML = [
        ...prods.map((p) => `
          <a href="${pagesPath}detail-produk.html?slug=${p.slug}" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px;border:1px solid var(--line);">
            <div><strong style="display:block;font-size:14px;">${t(p.nameId, p.nameEn)}</strong><span class="mono-meta">${p.no} · ${p.sku}</span></div>
            <span class="font-mono small">${formatIDR(p.price)}</span>
          </a>
        `),
        ...arts.map((a) => `
          <a href="${pagesPath}panduan-artikel.html" style="padding:10px;border:1px solid var(--line);">
            <strong style="display:block;font-size:14px;">${t(a.titleId, a.titleEn)}</strong>
            <span class="mono-meta">${t('Artikel', 'Journal')} · ${a.date}</span>
          </a>
        `)
      ].join('') || `<p class="small muted">${t('Tidak ada hasil cocok.', 'No matching results.')}</p>`;
    };
    render('');
    input.oninput = (e) => render(e.target.value);
  }

  /* Reusable Product Card Renderer */
  function renderProductCard(p, showQuickCart) {
    const favs = getFavs();
    const cmp = getCompare();
    const stockState = getProductStockState(p);
    const stockTag = stockState === 'out'
      ? `<span class="tag tag-out product-stock-flag">${t('Habis', 'Sold Out')}</span>`
      : stockState === 'low'
        ? `<span class="tag tag-low product-stock-flag">${t(`Sisa ${p.stock}`, `${p.stock} Left`)}</span>`
        : '';
    const altImg = p.images && p.images[1] ? p.images[1] : null;
    return `
      <article class="product-card reveal">
        <div class="product-media">
          <a href="${pagesPath}detail-produk.html?slug=${p.slug}" style="display:block;width:100%;height:100%;">
            <img src="${basePath}assets/images/${p.images[0]}" alt="${t(p.nameId, p.nameEn)}" class="img-primary" loading="lazy" data-prod-img="${p.id}" />
            ${altImg ? `<img src="${basePath}assets/images/${altImg}" alt="" class="img-alt" aria-hidden="true" loading="lazy" />` : ''}
          </a>
          <span class="product-no">${p.no}</span>
          <div class="product-quick-actions">
            <button type="button" class="quick-icon-btn ${favs.includes(p.id) ? 'active' : ''}" data-fav-id="${p.id}" aria-label="${t('Favorit', 'Favorite')}" aria-pressed="${favs.includes(p.id)}">♥</button>
            <button type="button" class="quick-icon-btn ${cmp.includes(p.id) ? 'active' : ''}" data-cmp-id="${p.id}" aria-label="${t('Bandingkan', 'Compare')}">⇄</button>
          </div>
          ${stockTag}
          <div class="product-hover-bar">
            <a href="${pagesPath}detail-produk.html?slug=${p.slug}">${t('Detail', 'View')}</a>
            ${showQuickCart !== false ? `<button type="button" data-add-cart="${p.id}" ${stockState === 'out' ? 'disabled' : ''}>${t('+ Keranjang', '+ Add')}</button>` : ''}
          </div>
        </div>
        <div class="product-body">
          <div class="product-cat-row">
            <span>${p.sku}</span>
            <span>${t(p.labelId, p.labelEn)}</span>
          </div>
          <h3 class="product-title"><a href="${pagesPath}detail-produk.html?slug=${p.slug}">${t(p.nameId, p.nameEn)}</a></h3>
          <p class="product-desc">${t(p.shortId, p.shortEn)}</p>
          <div class="product-price-row">
            <div class="product-price">
              ${formatIDR(p.price)}
              ${p.comparePrice ? `<small style="text-decoration:line-through;">${formatIDR(p.comparePrice)}</small>` : `<small>${t('Contoh', 'Sample')}</small>`}
            </div>
            <span class="xs muted">${p.variants.length} ${t('varian', 'variants')}</span>
          </div>
          <div class="product-card-actions">
            <a href="${pagesPath}detail-produk.html?slug=${p.slug}" class="btn btn-outline btn-sm" style="flex:1;">${t('Detail', 'View')}</a>
            ${showQuickCart !== false ? `<button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-add-cart="${p.id}" ${stockState === 'out' ? 'disabled' : ''}>${t('+ Keranjang', '+ Cart')}</button>` : ''}
          </div>
        </div>
      </article>
    `;
  }

  function bindProductCards(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-add-cart]').forEach((btn) => {
      btn.onclick = () => {
        const pid = btn.dataset.addCart;
        const img = btn.closest('.product-card')?.querySelector('[data-prod-img]');
        addToCart(pid, null, 1, img);
      };
    });
    scope.querySelectorAll('[data-fav-id]').forEach((btn) => {
      btn.onclick = () => toggleFav(btn.dataset.favId);
    });
    scope.querySelectorAll('[data-cmp-id]').forEach((btn) => {
      btn.onclick = () => toggleCompare(btn.dataset.cmpId);
    });
  }

  /* Translate static [data-id] / [data-en] elements */
  function applyStaticI18n() {
    const lang = getLang();
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-id][data-en]').forEach((el) => {
      el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-id');
    });
    document.querySelectorAll('[data-ph-id][data-ph-en]').forEach((el) => {
      el.setAttribute('placeholder', lang === 'en' ? el.getAttribute('data-ph-en') : el.getAttribute('data-ph-id'));
    });
  }

  /* FAQ Accordion */
  function initAccordions() {
    document.querySelectorAll('.faq-q').forEach((btn) => {
      btn.onclick = () => {
        const item = btn.closest('.faq-item');
        item.classList.toggle('open');
        btn.setAttribute('aria-expanded', item.classList.contains('open') ? 'true' : 'false');
      };
    });
  }

  /* Lazy Video Facade */
  function initVideoFacades() {
    document.querySelectorAll('[data-video-embed]').forEach((el) => {
      el.onclick = () => {
        const url = el.getAttribute('data-video-embed');
        el.innerHTML = `<iframe src="${url}&autoplay=1" title="Video Rupa Pilihan" style="width:100%;height:100%;border:0;" allow="autoplay; encrypted-media" allowfullscreen loading="lazy"></iframe>`;
      };
    });
  }

  /* Scroll Reveal */
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach((el) => io.observe(el));
  }

  window.RupaPilihanUI = {
    t,
    getLang,
    basePath,
    pagesPath,
    renderProductCard,
    bindProductCards,
    addToCart,
    openCartDrawer,
    openLightbox,
    openModal,
    showToast,
    initAccordions,
    initVideoFacades,
    initReveal,
    formatIDR
  };

  document.addEventListener('DOMContentLoaded', () => {
    const prog = document.createElement('div');
    prog.className = 'scroll-progress';
    prog.setAttribute('aria-hidden', 'true');
    document.body.prepend(prog);
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.width = h > 0 ? `${Math.min(100, (window.scrollY / h) * 100)}%` : '0%';
    }, { passive: true });
    buildShell();
    applyStaticI18n();
    updateCartUI();
    renderCompareTray();
    initAccordions();
    initVideoFacades();
    initReveal();
    if (window.initRupaPage) window.initRupaPage();
  });
})();
