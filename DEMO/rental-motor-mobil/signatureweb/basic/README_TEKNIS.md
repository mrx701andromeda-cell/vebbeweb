# README Teknis — Kelana Wheels (D076)

## Arsitektur
Proyek ini adalah situs statis murni tanpa framework, tanpa bundler, tanpa `node_modules`, dan tanpa backend.

- **HTML5 semantik:** 8 file terpisah dengan path relatif (`./` di `index.html`, `../` di `pages/*.html`) sehingga berfungsi saat diekstrak dan dipindahkan ke hosting/komputer mana pun.
- **CSS3:** Seluruh sistem desain berada di `assets/css/style.css` menggunakan CSS custom properties (`--kw-*`), SVG data-URI kontur topografi, CSS Grid/Flexbox, responsif hingga layar mobile (`<= 600px`), serta dukungan `prefers-reduced-motion`.
- **JavaScript (Vanilla ES6):**
  - `assets/js/translations.js`: mendefinisikan `window.KELANA_CONFIG`, `window.KELANA_GALLERY` (10 entri foto), `window.KELANA_FLEET` (6 unit armada), dan `window.KELANA_I18N` (kamus lengkap `id` & `en`).
  - `assets/js/main.js`: mengelola sistem bilingual (`localStorage`), dropdown/sticky nav, drawer mobile, *scroll reveal*, filter katalog, hidrasi foto dinamis & kalkulator estimasi di `detail-kendaraan.html`, akordeon FAQ, validasi formulir WhatsApp, dan Lightbox.
- **Aset Font Eksternal:** Google Fonts (`Cormorant Garamond`, `Barlow Condensed`, `Inter`). Saat offline, browser memakai fallback `Georgia`, `Arial Narrow`, dan sans-serif sistem.
- **Ikon:** Menggunakan inline SVG ringan pada HTML agar tidak menambah hitungan tag `<img>` foto; file lokal cadangan `assets/icons/whatsapp.svg` dan `assets/icons/arrow-up.svg` tetap disediakan.

## Ketentuan Batas 10 Foto
Total file JPEG di `assets/images/` adalah **10 file**, dan total tag `<img ...>` statis di seluruh 8 file HTML juga **tepat 10 tag** (setiap file JPEG muncul tepat satu kali di HTML statis). Halaman `pages/detail-kendaraan.html` memuat gambar unit yang dipilih secara dinamis melalui JavaScript (`#vd-img-slot`) dari kumpulan 10 file yang sama.

## Cara Menjalankan Lokal
```bash
cd KELANA_WHEELS_WEBSITE
python3 -m http.server 8080
# Buka http://localhost:8080/
```

## Cara Publikasi
Unggah seluruh isi folder `KELANA_WHEELS_WEBSITE/` (bukan folder pembungkus di atasnya jika hosting langsung membaca root) ke direktori publik (`public_html/`, `dist/`, atau root proyek di Netlify / Cloudflare Pages / GitHub Pages). Pastikan `index.html`, `pages/`, `assets/`, `favicon.svg`, `robots.txt`, dan `sitemap.xml` berada satu level.
