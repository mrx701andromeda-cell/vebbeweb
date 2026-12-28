# Dokumentasi Teknis — Paviliun Tujuh (D056)

## Teknologi yang Digunakan
- **HTML5 semantik**: Landmark `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `aria-label`, `aria-expanded`, dan *skip link*.
- **CSS3 murni** (`assets/css/style.css`): CSS Custom Properties (`:root`), CSS Grid & Flexbox responsif, tanpa framework eksternal maupun bundler.
- **JavaScript Vanilla** (`assets/js/translations.js` dan `assets/js/main.js`): Tanpa library pihak ketiga, mendukung mode *reduced motion*.
- **Font Web**: Google Fonts `Cormorant Garamond` (editorial serif) & `DM Sans` (sans-serif navigasi & isi).
- **Aset Gambar**: 12 foto format `.webp` teroptimasi dengan atribut `loading="lazy"` (kecuali hero utama `fetchpriority="high"`).

## Struktur Data & Pengendali Bilingual
Semua konfigurasi brand, data kamar, daftar galeri, dan kamus terjemahan **ID / EN** berada di `assets/js/translations.js`:
- `window.PAVILIUN_CONFIG`: Nama brand, domain placeholder, nomor WhatsApp, surel, tautan Maps & sosial media, serta kunci penyimpanan `paviliun_lang`.
- `window.PAVILIUN_ROOMS`: 6 tipe kamar beserta harga bulanan/triwulanan/tahunan, deposit, lantai, luas m², dan fasilitas ID/EN.
- `window.PAVILIUN_GALLERY`: Tepat 12 entri foto yang dipetakan 1:1 ke file `.webp` di `assets/images/`.
- `window.PAVILIUN_I18N`: Kamus teks lengkap untuk kedua bahasa (`id` dan `en`) pada seluruh 8 halaman.

Saat pengguna menekan tombol `ID` atau `EN`:
1. Pilihan disimpan ke `localStorage` (`paviliun_lang`).
2. Elemen `[data-i18n]`, `[data-i18n-html]`, `[data-i18n-placeholder]`, dan `[data-i18n-aria]` diperbarui secara langsung.
3. `<html lang>`, `<title>`, `<meta name="description">`, `og:title`, dan `og:description` ikut disinkronkan ke bahasa aktif.
4. Komponen dinamis (kartu kamar, tabel perbandingan, detail kamar, kalkulator sewa, galeri 12 foto, tabel harga, tabel akses lokasi, FAQ accordion, dan pilihan kamar form survei) dirender ulang sesuai bahasa aktif.

## Keamanan & Aksesibilitas Dasar
- Fungsi `escapeHtml()` membungkus seluruh teks dinamis sebelum masuk ke DOM untuk mencegah injeksi HTML.
- Focus outline aktif (`:focus-visible`) menggunakan warna Moss Green agar mudah terlihat saat navigasi keyboard.
- Lightbox dan mobile drawer mendukung penutupan via tombol `Escape`; Lightbox juga mendukung `ArrowLeft` dan `ArrowRight`.
- Seluruh tautan eksternal menggunakan `rel="noopener noreferrer"`.

## Catatan Pengemasan ZIP Lokal
Untuk mengemas ulang folder ini secara lokal:
```bash
zip -r 056_Paviliun_Tujuh_WEBSITE_FINAL.zip Paviliun_Tujuh_WEBSITE -x "*.DS_Store" "*__MACOSX*"
```
