# README Teknis — Sora Objects (D105)

## Arsitektur & Teknologi

- **Stack**: HTML5 semantik + CSS3 modern (`assets/css/style.css`) + Vanilla JavaScript ES6 (`assets/js/translations.js`, `assets/js/main.js`).
- **Tanpa Build Step**: Siap dijalankan langsung di hosting statis mana pun tanpa Node.js atau bundler.
- **Sistem Desain**: Editorial Swiss Minimalism — grid 12 kolom, palet ink black (`#141413`), warm ivory (`#F6F3EC`), limestone (`#ECE7DC`), aged brass (`#9C7A42` / `#6D542A`), panel kaca tipis transparan (`backdrop-filter: blur(12px)`), sudut tombol tegas, dan tipografi Google Fonts `Archivo`, `DM Sans`, serta `IBM Plex Mono`.

## Mekanisme JavaScript (`assets/js/main.js`)

1. **Dwibahasa (`ID` default / `EN`)**: Menyimpan preferensi bahasa di `localStorage` dengan kunci `sora_lang`, menerjemahkan atribut `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, `data-i18n-alt`, serta memperbarui `document.title` dan `meta[name="description"]` secara dinamis dari kunci `meta.<page>.title` / `meta.<page>.desc`.
2. **Navigasi & Drawer Mobile**: Dropdown desktop (`[data-dropdown]`), penanda halaman aktif (`data-nav-page`), dan drawer mobile (`#mobileDrawer`).
3. **Filter Katalog & Galeri**: `initFilters()` mendukung parameter query URL `?cat=lighting|tableware|furniture|desk` di `pages/katalog-produk.html`.
4. **Detail Produk (PDP)**: `initProductDetail()` memuat 6 SKU unggulan dari `PRODUCT_DATA` dengan dukungan parameter URL `?sku=SO-L01`.
5. **Pemilih Material (`koleksi-varian.html`)**: `initFinishSwatches()` mengganti gambar dan deskripsi 4 finishing (`ink`, `brass`, `oak`, `ivory`).
6. **Toggle Harga Bundling (`promo-penawaran.html`)**: `initBundleToggle()` menghitung ulang harga satuan ke paket bundling (-12%).
7. **Lightbox Galeri (`galeri-produk.html`)**: Navigasi klik dan keyboard (`ArrowLeft`, `ArrowRight`, `Escape`) yang menghormati filter kategori aktif.
8. **Slider & Akordeon FAQ**: Kontrol panah + dot pada `ulasan-pelanggan.html` dan `index.html`, serta FAQ buka/tutup di `pengiriman-pengembalian.html`.
9. **Formulir Permintaan Frontend**: `initInquiryForm()` melakukan validasi input, kalkulasi estimasi IDR langsung, menampilkan ringkasan pada `#inquiryModal`, dan menyusun tautan WhatsApp otomatis.

## Aksesibilitas & Performa

- Skip link (`.skip-link`), focus ring kontras, label ARIA lengkap, dukungan `prefers-reduced-motion`.
- `loading="lazy"` untuk gambar di bawah lipatan layar dan `fetchpriority="high"` pada gambar hero utama.
- Fallback otomatis `initImageFallback()` apabila path gambar tidak ditemukan.
- Scroll reveal aman tanpa JavaScript (elemen hanya disembunyikan ketika `html.js-ready` aktif).
