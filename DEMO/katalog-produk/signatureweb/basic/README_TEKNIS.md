# README TEKNIS — KATALOG KARSA

## 1. Peta Struktur Folder Aktual
```text
KATALOG_KARSA_WEBSITE/
├── index.html
├── pages/
│   ├── tentang.html
│   ├── kategori.html
│   ├── katalog.html
│   ├── detail-produk.html
│   ├── koleksi.html
│   ├── unggulan.html
│   └── promo.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   └── translations.js
│   ├── images/
│   │   ├── 01-hero-koleksi-karsa.jpg
│   │   ├── 02-lampu-meja-sendi.jpg
│   │   ├── 03-sistem-organizer-modul.jpg
│   │   ├── 04-karaf-kaca-studio.jpg
│   │   ├── 05-jam-meja-monolit.jpg
│   │   ├── 06-bengkel-kurasi-karsa.jpg
│   │   ├── 07-detail-sendi-lampu.jpg
│   │   ├── 08-detail-modul-tray.jpg
│   │   ├── 09-detail-dial-monolit.jpg
│   │   └── 10-bundel-spesimen-material.jpg
│   ├── icons/
│   └── fonts/
├── favicon.svg
├── sitemap.xml
├── robots.txt
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Fungsi File Inti
| File / Folder | Fungsi |
|---------------|--------|
| `index.html` & `pages/*.html` | 8 dokumen HTML5 semantik terpisah dengan metadata SEO, Open Graph, Twitter Card, JSON-LD, header sticky, drawer mobile, footer, tombol WhatsApp mengambang, dan back-to-top. |
| `assets/css/style.css` | Seluruh sistem desain D081: CSS custom properties warna & font, grid responsif, potongan diagonal (`clip-path`), bingkai *contact-sheet*, tabel spesifikasi, accordion, lightbox, dan `@media (prefers-reduced-motion)`. |
| `assets/js/translations.js` | Pusat data proyek: objek `KARSA_CONFIG`, array `KARSA_PRODUCTS` (6 produk lengkap varian, ukuran, spesifikasi ID/EN), `KARSA_GALLERY_FRAMES` (10 frame lightbox), dan kamus `KARSA_I18N` (`id` & `en`). |
| `assets/js/main.js` | Logika interaksi murni tanpa library eksternal: pengalih bahasa (`localStorage` key `karsa_lang`), render dinamis katalog/detail/unggulan/stok/koleksi, filter/cari/urut, lightbox keyboard-accessible, accordion, drawer mobile, scroll reveal, dan simulasi formulir. |
| `assets/images/*.jpg` | Tepat 10 file foto lokal terkompresi (JPEG) — tidak ada tautan gambar eksternal yang rawan rusak. |
| `favicon.svg` | Ikon monogram geometris vektor. |
| `sitemap.xml` & `robots.txt` | File indeks teknis SEO dasar dengan placeholder `GANTI_DENGAN_DOMAIN_FINAL`. |

## 3. Dependensi Eksternal
- **Tidak ada bundler, framework, atau `node_modules`.**
- **Google Fonts** (`Barlow Condensed`, `DM Sans`, `IBM Plex Mono`) dimuat via `<link>` di setiap file HTML. Jika offline, CSS otomatis memakai fallback sistem (`Arial Narrow`, `-apple-system`, `ui-monospace`).
- **Google Maps Embed** (`iframe` pada `pages/promo.html`) menggunakan URL `output=embed` publik tanpa API key.
- **Folder `assets/icons/` dan `assets/fonts/`** disediakan kosong agar sesuai struktur referensi ZIP dan siap menampung file lokal bila pelanggan ingin menyimpan font/ikon sendiri.

## 4. Cara Menjalankan & Memublikasikan
- **Lokal:** buka `index.html` atau jalankan `python3 -m http.server 8080` di dalam folder `KATALOG_KARSA_WEBSITE/`.
- **Deployment/Hosting:** tidak ada tahap *build* (`npm run build`). Unggah seluruh isi folder `KATALOG_KARSA_WEBSITE/` langsung ke direktori publik hosting (misalnya `public_html/` pada cPanel, Netlify Drop, Cloudflare Pages, atau Vercel static).
- **Setelah domain aktif:** ganti seluruh teks `GANTI_DENGAN_DOMAIN_FINAL` pada 8 file HTML, `sitemap.xml`, `robots.txt`, dan `assets/js/translations.js` dengan domain HTTPS final.

## 5. Batasan Teknis yang Diketahui
1. **Bilingual sisi klien:** `title` dan `meta description` diperbarui oleh JavaScript ketika bahasa diganti, namun crawler tanpa eksekusi JS hanya membaca bahasa default HTML (`id`). Oleh karena itu, tidak diklaim memiliki URL terindeks terpisah ID/EN (tidak ada `hreflang` silang fiktif).
2. **Formulir statis:** formulir di `pages/promo.html` tidak memiliki endpoint backend/database dan hanya membuat ringkasan validasi untuk diteruskan lewat WhatsApp.
3. **Catatan foto 07–10:** empat foto makro/detail (`07-detail-sendi-lampu.jpg` s.d. `10-bundel-spesimen-material.jpg`) dihasilkan dari pemotongan dan penyesuaian kontras resolusi tinggi foto studio utama agar total aset tepat 10 gambar lokal yang selaras.
