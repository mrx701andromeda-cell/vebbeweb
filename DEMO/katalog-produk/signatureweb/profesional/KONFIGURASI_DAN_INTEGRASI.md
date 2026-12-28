# Konfigurasi & Integrasi — Sora Objects (D105)

Dokumen ini menjelaskan titik konfigurasi utama tanpa backend tambahan.

## 1. Nomor WhatsApp & Bahasa Default (`assets/js/main.js`)

- Konstanta `WA_NUMBER`: ubah `"6281345678910"` ke nomor WhatsApp bisnis resmi (format kode negara tanpa `+` atau spasi).
- Konstanta `LANG_KEY`: `"sora_lang"` (menyimpan pilihan bahasa `"id"` atau `"en"` di `localStorage`).

## 2. Data Produk Dinamis (`assets/js/main.js`)

- Objek `PRODUCT_DATA` menyimpan 6 SKU unggulan (`SO-L01`, `SO-L02`, `SO-T01`, `SO-T02`, `SO-F01`, `SO-D01`) yang tampil pada `pages/detail-produk.html`.
- Objek `FINISH_INFO` menyimpan 4 pilihan material (`ink`, `brass`, `oak`, `ivory`) pada `pages/koleksi-varian.html`.

## 3. Kamus Dwibahasa (`assets/js/translations.js`)

- Seluruh teks antarmuka disimpan dalam `window.SORA_TRANSLATIONS.id` dan `window.SORA_TRANSLATIONS.en`.
- Saat mengganti judul/deskripsi SEO pada file HTML statis, perbarui juga kunci `meta.<page>.title` dan `meta.<page>.desc` agar perubahan bahasa tetap konsisten.

## 4. Formulir Pemesanan Frontend (`pages/panduan-pemesanan.html`)

- Saat ini `#inquiryForm` **belum terhubung ke server/database** dan hanya menghasilkan ringkasan lokal di modal `#inquiryModal` beserta tombol kirim ke WhatsApp.
- Jika ingin menerima email langsung tanpa backend sendiri, Anda dapat menambahkan atribut `action` layanan form statis pihak ketiga (mis. Formspree / Web3Forms) dan menyesuaikan listener `submit` di `initInquiryForm()`.

## 5. Peta Google Maps (`pages/panduan-pemesanan.html`)

- Ganti parameter koordinat `q=-6.2565,106.8147` pada atribut `src` `<iframe>` dan tautan `Open in Google Maps` sesuai koordinat toko/showroom final.

## 6. Tipografi & Warna (`assets/css/style.css`)

- Seluruh warna dan font terpusat di blok `:root`:
  - `--ink: #141413`
  - `--ivory: #F6F3EC`
  - `--limestone: #ECE7DC`
  - `--brass: #9C7A42`
  - `--brass-ink: #6D542A`
  - `--font-display: 'Archivo', system-ui, sans-serif`
  - `--font-body: 'DM Sans', system-ui, sans-serif`
  - `--font-mono: 'IBM Plex Mono', ui-monospace, monospace`
