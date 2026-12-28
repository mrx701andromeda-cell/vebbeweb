# Konfigurasi & Status Integrasi — KotaKita Realty (D067)

## Fitur Aktif (Frontend Statis Murni)

| Fitur | Lokasi File | Status |
|---|---|---|
| Navigasi Split-Crest & Drawer Mobile | Semua HTML + `main.js` | Aktif |
| Switcher Bilingual ID / EN (`kotakita_lang`) | `translations.js` + `main.js` | Aktif (`localStorage`) |
| Filter Ganda Katalog (Tipe + Lokasi) | `pages/katalog.html` + `main.js` | Aktif (DOM client-side) |
| Detail Properti Dinamis (`?unit=`) | `pages/detail-properti.html` + `translations.js` | Aktif (data JS lokal) |
| Skematik Denah & Tabel Perbandingan | `pages/tipe-unit.html` | Aktif (ilustrasi SVG demo) |
| Kalkulator KPR Interaktif + Preset Listing | `index.html`, `pages/skema.html`, `main.js` | Aktif (simulasi matematis) |
| Galeri 14 Foto + Lightbox Interaktif | `pages/galeri.html` + `main.js` | Aktif |
| Validasi Form Survei → Ringkasan WhatsApp | `pages/detail-properti.html`, `pages/lokasi.html` | Aktif (client-side) |
| Peta Embed OpenStreetMap | `pages/lokasi.html` | Aktif (koordinat demo) |
| SEO Meta, Open Graph, Twitter, JSON-LD, Sitemap | 10 HTML + `sitemap.xml` + `robots.txt` | Siap diganti domain klien |

## Layanan Eksternal yang Tidak Termasuk (Membutuhkan Backend)

| Layanan | Keterangan |
|---|---|
| Database / CMS Listing | Seluruh data tersimpan statis di `translations.js` dan HTML |
| Booking / Reservasi Otomatis | Form hanya membuat ringkasan pesan ke WhatsApp |
| Payment Gateway | Tidak ada transaksi pembayaran online aktif |
| Pengajuan KPR Bank Otomatis | Kalkulator bersifat estimasi matematis anuitas tetap |
| Email Transaksional / CRM | Tidak ada endpoint server (`POST /api/*`) |

## Variabel Konfigurasi Utama

Edit bagian paling atas `assets/js/translations.js`:

```javascript
window.KOTAKITA_CONFIG = {
  brandName: "KotaKita Realty",
  whatsappNumber: "628112345067", // format internasional tanpa tanda +
  phoneDisplay: "(022) 5550-0670",
  email: "advisory@kotakitarealty-demo.example",
  address: "Jl. Ciumbuleuit No. 67, Cidadap, Bandung 40142, Jawa Barat",
  domain: "https://kotakitarealty-demo.example"
};
```
