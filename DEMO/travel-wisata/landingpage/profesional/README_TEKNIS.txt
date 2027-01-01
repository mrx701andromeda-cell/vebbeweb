DOKUMENTASI TEKNIS — CAKRAWALA TRIP
===================================

TEKNOLOGI
- HTML5 semantik (landmark header, nav, main, section, article, footer).
- CSS3 modern dengan CSS Custom Properties, Flexbox, Grid, clip-path diagonal,
  dan media queries responsif.
- Vanilla JavaScript (ES6+), tanpa framework atau library eksternal berat.
- Tipografi Google Fonts: Cormorant Garamond (headline serif) & Manrope (UI/body).

OPTIMASI PERFORMA
- Seluruh 6 gambar berformat WebP terkompresi (~462 KB total untuk 6 foto).
- Atribut `loading="lazy"` pada gambar di bawah lipatan layar dan
  `fetchpriority="high"` pada gambar utama hero.
- Iframe Google Maps memakai `loading="lazy"`.
- 2 embed video YouTube memakai pola facade (thumbnail + tombol putar) sehingga
  skrip YouTube eksternal tidak dimuat saat halaman pertama kali dibuka.
- Animasi dibatasi pada properti GPU (`transform`, `opacity`) dan menghormati
  preferensi sistem `prefers-reduced-motion`.

PERILAKU RESPONSIF & NAVIGASI
- Breakpoint utama: Mobile (< 768px), Tablet (768px–1023px), Desktop (>= 1024px).
- Menggunakan `overflow-x: clip` agar tidak terjadi scroll horizontal sekaligus
  menjaga fungsi `position: sticky` header tetap normal.
- Pada viewport < 1024px, menu navigasi tampil sebagai drawer vertikal penuh
  dengan `overflow-y: auto` dan `overscroll-behavior: contain` sehingga seluruh
  menu tetap bisa di-scroll pada HP maupun tablet lanskap.
- Listener `window.matchMedia('(min-width: 1024px)')` dan CSS `@media (min-width: 1024px)`
  memastikan saat pengguna beralih dari mode HP/tablet (dengan menu terbuka) ke
  tampilan desktop, drawer langsung tertutup dan kunci scroll `body` dilepas mulus.

CATATAN MINIFIKASI
- File `assets/css/style.css` dan `assets/js/script.js` disediakan dalam bentuk
  terbaca agar mudah disesuaikan pelanggan. Untuk produksi dengan trafik tinggi,
  Anda dapat meminifikasi keduanya melalui alat seperti lightningcss / esbuild /
  terser atau fitur minify otomatis dari Cloudflare Pages / Netlify.

KOMPATIBILITAS BROWSER
- Chrome, Edge, Firefox, Safari modern (desktop, Android, iOS).
- Tidak memerlukan database, Node.js, PHP, atau build step di server hosting.
