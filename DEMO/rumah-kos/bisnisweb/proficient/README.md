# Paviliun Tujuh — Website Rumah Kos (D056)

Website multi-page statis murni (**HTML5, CSS3, Vanilla JavaScript**) untuk **Paviliun Tujuh** — hunian rumah kos bergaya *quiet luxury* di Cipete Selatan, Jakarta Selatan (data demonstrasi).

## Ringkasan Paket
- **Jenis Website**: Multipage Website (8 halaman HTML terpisah)
- **Aset Visual**: Tepat **12 foto `.webp`** teroptimasi di `assets/images/`
- **Bahasa**: Bilingual penuh **Bahasa Indonesia (ID)** default & **English (EN)** (tersimpan di `localStorage` kunci `paviliun_lang`)
- **Identitas Desain**: Palet **Moss Green** (`#354836`), **Warm Oat** (`#F4EFE6`), dan **Espresso** (`#261D17`), tipografi *Cormorant Garamond* + *DM Sans*, pembukaan *full-bleed*, kolom baca terpusat, dan pita gambar-teks bergantian.

## Struktur Folder & File
```text
Paviliun_Tujuh_WEBSITE/
├── index.html                        # 01. Beranda Kos
├── pages/
│   ├── tentang.html                  # 02. Tentang Hunian
│   ├── tipe-kamar.html               # 03. Tipe Kamar (dengan filter)
│   ├── detail-kamar.html             # 04. Detail Kamar + Kalkulator Sewa
│   ├── fasilitas-bersama.html        # 05. Fasilitas Bersama + Galeri 12 Foto
│   ├── harga-sewa.html               # 06. Harga & Periode Sewa
│   ├── lokasi-lingkungan.html        # 07. Lokasi & Lingkungan (Google Maps)
│   └── aturan-penghuni.html          # 08. Aturan, FAQ Accordion, Form Survei & Kontak
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── translations.js           # Konfigurasi demo, 6 kamar, 12 galeri & kamus ID/EN
│   │   └── main.js                   # Interaksi, filter, kalkulator, Lightbox, FAQ & form
│   └── images/                       # Tepat 12 file foto .webp
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
├── README_PANDUAN_PENGGANTIAN.md     # Panduan penggantian SEO & konten presisi
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## Cara Menjalankan di Lokal
1. Ekstrak `056_Paviliun_Tujuh_WEBSITE_FINAL.zip`.
2. Anda dapat langsung membuka `index.html` di browser modern, **atau** menjalankannya lewat server lokal agar fitur `history.replaceState` pada halaman detail dan rute relatif bekerja paling stabil:
   ```bash
   cd Paviliun_Tujuh_WEBSITE
   python3 -m http.server 8080
   ```
   Lalu akses `http://localhost:8080` di browser.

## Fitur yang Berfungsi (Frontend Statis)
- Navigasi 8 halaman dengan penanda menu aktif, header *sticky*, dan drawer mobile.
- Pengalih bahasa **ID / EN** di setiap halaman dengan penyimpanan `localStorage`.
- Filter tipe kamar (Studio, Deluxe, Suite, Lantai 1, Lantai 2) di `pages/tipe-kamar.html`.
- Pemilih kamar dinamis (`?room=...`), pergantian foto utama, dan **kalkulator estimasi sewa** di `pages/detail-kamar.html`.
- Galeri interaktif **12 foto** dengan Lightbox (navigasi panah keyboard, tombol Prev/Next, dan `Escape`).
- FAQ Accordion yang dapat dibuka/tutup di `pages/aturan-penghuni.html`.
- Formulir penjadwalan survei dengan validasi sisi klien yang menghasilkan ringkasan siap kirim ke **WhatsApp**.
- Google Maps *embed* demo, tautan media sosial, tombol *floating* WhatsApp, tombol *back to top*, dan animasi *scroll reveal* ringan.

## Batasan Sistem (Memerlukan Integrasi Eksternal)
Seluruh data alamat, tarif, ketersediaan kamar, testimoni, dan nomor telepon adalah **data demo**. Website ini **tidak** memiliki:
- Database, login penghuni, dashboard admin, atau CMS.
- Sistem booking kamar otomatis atau payment gateway.
- Pengiriman email/formulir server-side otomatis (formulir survei mengarahkan ringkasan ke WhatsApp).
