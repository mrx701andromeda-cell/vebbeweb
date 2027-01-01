README TEKNIS — UMA LAZUARDI VILLA
==================================

ARSITEKTUR & LAYOUT
- Single Page HTML5, CSS3 (Grid + Flexbox + CSS Custom Properties), Vanilla JS ES6+.
- Palet warna: Lazuardi Deep Teal (#13343E / #0C232B), Ivory Linen (#F7F4EE), Brass (#B5733B).
- Navigasi atas melayang transparan (berubah solid saat digulir) + menu drawer mobile.
- Bingkai foto organik tanpa kotak kaku: lengkungan arch, sudut daun, oval kapsul, dan grid 12 kolom asimetris.

UKURAN ASET GAMBAR (OPTIMASI HOSTING)
- 01-uma-lazuardi-hero-pool.webp         : 65 KB (1200px)
- 02-uma-lazuardi-courtyard-suite.webp   : 55 KB (920px)
- 03-uma-lazuardi-terracotta-living.webp : 73 KB (920px)
- 04-uma-lazuardi-family-pavilion.webp   : 85 KB (960px)
- 05-uma-lazuardi-breakfast-terrace.webp : 72 KB (900px)
- 06-uma-lazuardi-sunset-garden.webp     : 84 KB (960px)
Total: ~433 KB (turun lebih dari 92% dari ukuran asli 5,7 MB).

FITUR INTERAKTIF
- Filter katalog unit villa (Semua / Suite / Paviliun / Keluarga)
- Filter galeri foto (Semua / Eksterior / Interior / Suasana) + Lightbox keyboard
- Switcher bahasa ID / EN penuh dengan penyimpanan localStorage (try/catch aman)
- Video facade lazy-load (maks. 1 video embed)
- Slider ulasan tamu dengan kontrol panah, indikator titik, dan gesture geser HP
- FAQ accordion aksesibel (aria-expanded)
- Validasi formulir pertanyaan -> redirect pesan terformat ke WhatsApp
- Tombol WhatsApp mengambang & Kembali ke Atas

CATATAN PENGUJIAN
Validasi sintaks JS, integritas ZIP, dan ukuran file gambar telah dicek otomatis.
Pengujian visual di perangkat fisik tetap disarankan setelah publikasi.
