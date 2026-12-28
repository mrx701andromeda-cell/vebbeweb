# Konfigurasi dan Integrasi — Bumi Jelajah (D065)

Dokumen ini memisahkan dengan jelas fitur yang **sudah berfungsi penuh di sisi klien**, fitur **frontend-only (simulasi)**, dan integrasi eksternal yang memerlukan akun/layanan tambahan sebelum produksi.

---

## 1. Status Fitur & Integrasi

| Fitur / Layanan | Status Saat Ini | Detail Aktual | Langkah Produksi |
|---|---|---|---|
| Navigasi 10 halaman + rel bab vertikal | **Berfungsi penuh** | Link relatif lintas `index.html` dan `pages/*.html` + `IntersectionObserver` scroll-spy | Pertahankan struktur folder saat upload |
| Switch bahasa ID / EN | **Berfungsi penuh** | `assets/js/translations.js` + `localStorage` (`bumi_jelajah_lang`) | Perbarui kedua bahasa bila teks/paket diubah |
| Filter destinasi & tab lokasi | **Berfungsi penuh** | Logika sisi klien di `assets/js/main.js` | Sesuaikan `data-category` jika menambah destinasi |
| Akordeon itinerary & FAQ | **Berfungsi penuh** | Murni JS dengan `aria-expanded` | Ubah isi rencana harian sesuai paket asli |
| Kalkulator estimasi biaya | **Berfungsi penuh (simulasi)** | `BumiUtils.estimateTripCost` (diskon 8% ≥ 6 pax, 14% ≥ 10 pax) | Sesuaikan tarif & biaya add-on di HTML/JS |
| Galeri Lightbox 6 frame | **Berfungsi penuh** | Navigasi tombol + keyboard (`←`, `→`, `Esc`) | Ganti foto di `assets/images/` dengan foto asli |
| Formulir permintaan rute | **Frontend saja (manual WA)** | Validasi input → ringkasan `#inquiry-summary` → link `wa.me/6281290406565` | Ganti nomor WA bisnis atau hubungkan backend/email bila ingin pengiriman otomatis |
| Tautan WhatsApp & kontak | **Demo placeholder** | `6281290406565` / `+62 812-9040-6565` / `halo@bumijelajah.example` | Ganti di `assets/js/utils.js`, HTML, dan JSON-LD |
| Peta Google Maps | **Embed demo** | Iframe Google Maps Prawirotaman Yogyakarta di `pages/privat-grup.html` | Ganti `src` iframe dengan lokasi kantor resmi |
| Font Web (Google Fonts) | **Aktif via CDN** | `Fraunces` dan `DM Sans` | Opsional: *self-host* file font lokal |
| Backend booking / database / email | **Belum ada** | Situs statis murni | Tambahkan layanan formulir atau API backend bila diperlukan |
| Payment Gateway | **Belum ada** | Tidak ada integrasi pembayaran online | Gunakan konfirmasi manual atau integrasi payment gateway terverifikasi |
| Domain final & HTTPS/SSL | **Placeholder** | Menggunakan `https://bumijelajah.example` | Ganti di tag SEO, `sitemap.xml`, `robots.txt`, dan JSON-LD |
| Search Console & GA4 | **Belum terhubung** | Belum ada token verifikasi / `gtag.js` | Pasang sesuai panduan item `J` dan `K` di `README_PANDUAN_PENGGANTIAN.md` |

---

## 2. Daftar Data Demo yang Wajib Diganti

| Item | Nilai Demo Saat Ini | Lokasi Utama |
|---|---|---|
| Brand | `Bumi Jelajah` | Header, rel, footer, `<title>`, OG, JSON-LD, `translations.js` |
| Domain | `https://bumijelajah.example` | Canonical, OG, Twitter, JSON-LD, `sitemap.xml`, `robots.txt` |
| WhatsApp | `6281290406565` / `+62 812-9040-6565` | `assets/js/utils.js`, footer, CTA melayang, JSON-LD |
| Email | `halo@bumijelajah.example` | Footer & JSON-LD |
| Alamat | `Jl. Prawirotaman No. 28, Brontokusuman, Mergangsan, Yogyakarta 55153 (Demo)` | Footer, JSON-LD, `pages/privat-grup.html` |
| Jam Layanan | `Senin–Sabtu 08.30 – 18.30 WIB` | Footer & JSON-LD (`Mo-Sa 08:30-18:30`) |
| Media Sosial | `@bumijelajah.id` / `Bumi Jelajah` | Footer |
| Harga Indikatif | `Rp 6.850.000`, `Rp 3.450.000`, `Rp 4.200.000` | `pages/paket-perjalanan.html`, `pages/detail-paket.html`, `index.html`, `translations.js` |
