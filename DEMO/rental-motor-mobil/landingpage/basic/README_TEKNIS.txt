RINGKASAN TEKNIS — LINTAS RODA
==============================

- Stack          : HTML5, CSS3, Vanilla JavaScript (tanpa framework / build step)
- Bahasa         : Dwi-bahasa Indonesia & Inggris (ID | EN) dengan penyimpanan localStorage (`lintas-roda-lang`)
- Tipografi      : Cormorant Garamond (display serif) + DM Sans (UI sans-serif, tabular-nums)
- Bentuk Bingkai : 1 bentuk konsisten `.frame-lr` (chamfer diagonal arsitektural) pada seluruh foto berbingkai
- Responsivitas  :
  * Desktop (>= 1024px) : Navigasi horizontal 5 tautan + tombol ID/EN + tombol WA
  * Tablet  (640–1023px): Navigasi ringkas ke menu drawer agar header lega
  * HP      (< 640px)   : Wordmark adaptif, tombol ID/EN ringkas, menu hamburger, grid 1 kolom
- Optimasi Aset  : 6 file WebP terkompresi (~741 KB total), lazy loading pada foto di bawah lipatan hero.
- Scroll Margin  : Seluruh section menggunakan `scroll-margin-top` agar judul tidak tertutup header sticky.
- Aksesibilitas  : Mendukung `prefers-reduced-motion`, kontras warna tinggi, atribut aria-pressed & aria-expanded.
