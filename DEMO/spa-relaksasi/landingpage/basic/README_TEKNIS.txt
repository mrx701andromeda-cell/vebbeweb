RINGKASAN TEKNIS — SVARA SANCTUARY
===================================

- Stack          : HTML5, CSS3, Vanilla JavaScript (tanpa framework / build step)
- Bahasa         : Indonesia & Inggris (ID | EN) dengan penyimpanan localStorage (`svara-sanctuary-lang`)
- Tipografi      : Instrument Serif (judul + angka indeks besar) + Plus Jakarta Sans (label & UI)
- Bentuk Bingkai : 1 bentuk konsisten `.frame-sv` (plakat cekung 4 sudut menggunakan CSS mask-image)
- Responsivitas  :
  * Desktop (>= 1024px) : 5 menu horizontal + tombol ID/EN + tombol Reservasi
  * Tablet  (640–1023px): Menu drawer agar header tetap lapang tanpa bertumpuk
  * HP      (< 640px)   : Wordmark adaptif, tombol ID/EN ringkas, hamburger, grid 1 kolom
- Performa Aset  : 6 foto WebP terkompresi (~422 KB total) dengan lazy loading di bawah hero.
- Scroll Margin  : Seluruh section memakai `scroll-margin-top` agar tidak tertutup sticky header.
