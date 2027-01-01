DOKUMENTASI TEKNIS — LUMA VILLA
===============================

TEKNOLOGI
- HTML5 semantik, CSS3 (Custom Properties, Grid, Flexbox), Vanilla JS ES6+.
- Tanpa framework, database, login, atau build step di server.
- Tipografi: Cormorant Garamond (serif) & DM Sans (sans-serif).

OPTIMASI PERFORMA
- 6 foto WebP terkompresi (~599 KB total).
- Atribut `loading="lazy"` pada gambar di bawah lipatan layar dan
  `fetchpriority="high"` pada gambar hero utama.
- Iframe Google Maps memakai `loading="lazy"`.
- 2 video YouTube memakai facade klik-untuk-putar sehingga beban awal ringan.
- Animasi scroll ringan memakai GPU (`transform`, `opacity`) dan menghormati
  pengaturan `prefers-reduced-motion`.

RESPONSIVITAS & NAVIGASI
- Breakpoint: HP (< 768px), Tablet (768–1023px), Desktop (>= 1024px).
- `overflow-x: clip` mencegah scroll horizontal tanpa merusak `position: sticky`.
- Drawer mobile/tablet menggunakan `overflow-y: auto` dan
  `overscroll-behavior: contain` agar menu tetap dapat di-scroll penuh pada HP
  maupun tablet.
- Listener `window.matchMedia('(min-width: 1024px)')` + aturan CSS
  `@media (min-width: 1024px) { .mobile-drawer { display: none !important; } }`
  menutup drawer secara instan dan melepas scroll-lock `body` saat pengguna
  memperlebar viewport dari mode HP/tablet ke desktop.
