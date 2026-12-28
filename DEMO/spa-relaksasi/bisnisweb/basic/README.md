# Ruang Hening — Website Statis Multipage (D048)

Website statis murni (**HTML5, CSS3, Vanilla JavaScript**) untuk kategori **Spa & Relaksasi** — paket **Business Web Basic (D048)**. Dapat dibuka dan dijalankan langsung tanpa framework atau proses build.

## Struktur Folder Proyek

```text
RUANG_HENING_WEBSITE/
├── index.html                        # 01. Beranda Spa (JSON-LD DaySpa)
├── favicon.svg                       # Monogram RH (hutan dalam, batu kapur, tembaga)
├── robots.txt                        # Petunjuk crawler & referensi sitemap
├── sitemap.xml                       # Peta situs untuk 6 halaman HTML
├── README.md                         # Ringkasan proyek ini
├── README_PANDUAN_PENGGANTIAN.md     # Panduan penggantian foto, data & SEO eksak
├── README_TEKNIS.md                  # Arsitektur CSS/JS & kompatibilitas
├── KONFIGURASI_DAN_INTEGRASI.md      # Integrasi WhatsApp, Maps, Form & Analytics
├── CHECKLIST_SEBELUM_PUBLIKASI.md    # Daftar periksa sebelum publikasi
├── pages/
│   ├── tentang.html                  # 02. Tentang Spa
│   ├── treatment.html                # 03. Daftar Treatment (strip kategori horizontal)
│   ├── detail-treatment.html         # 04. Detail Treatment (?id=, tahapan, form demo)
│   ├── paket.html                    # 05. Paket Perawatan (couple/relax/signature, FAQ, Maps)
│   └── terapis.html                  # 06. Terapis & Keahlian (profil contoh & standar)
└── assets/
    ├── css/style.css                 # Desain D048 (Deep Forest, Limestone, Muted Copper)
    ├── js/translations.js            # Konfigurasi, data layanan/paket/terapis & kamus ID/EN
    ├── js/main.js                    # Interaksi filter, detail switcher, FAQ, WA, form demo
    └── images/                       # 6 foto interior & ritual spa unik
        ├── hero-sanctuary.jpg
        ├── ruang-massage.jpg
        ├── body-ritual.jpg
        ├── ruang-facial.jpg
        ├── couple-bath.jpg
        └── tea-lounge.jpg
```

## Pemetaan 6 Halaman Utama

| No | Halaman | File | Fungsi Utama |
|---|---|---|---|
| 01 | Beranda Spa | `index.html` | Bento hero modular, strip kategori, treatment pilihan, piktogram botani, fasilitas, kutipan ilustrasi |
| 02 | Tentang Spa | `pages/tentang.html` | Filosofi wellness, desain ruang, bahan lokal terkurasi, tautan terapis |
| 03 | Daftar Treatment | `pages/treatment.html` | Menu 6 treatment (Massage, Body Treatment, Facial, Ritual) + strip kategori horizontal |
| 04 | Detail Treatment | `pages/detail-treatment.html` | Switcher `?id=`, galeri thumbnail, manfaat, langkah perawatan, catatan keamanan, form demo |
| 05 | Paket Perawatan | `pages/paket.html` | Paket Relaxation, Signature, Couple, ketentuan, FAQ akordeon, Google Maps embed |
| 06 | Terapis & Keahlian | `pages/terapis.html` | Profil contoh terapis, standar kebersihan & privasi, kontak dan lokasi |

## Catatan Jumlah Foto

Paket **D048** menetapkan batas konservatif maksimal **8 foto** (metadata/ringkasan menyebut 8, bagian layanan menyebut 10). Paket ini menyertakan **6 foto interior & ritual spa unik** khusus untuk Ruang Hening (aman di bawah batas 8 foto). Tersisa **2 slot opsional** jika pemilik menambahkan foto asli lokasi.

## Cara Menjalankan di Lokal

1. Ekstrak folder `RUANG_HENING_WEBSITE/`.
2. Buka dengan **VS Code + Live Server**, atau jalankan server statis lokal:
   ```bash
   python3 -m http.server 8080
   ```
3. Kunjungi `http://localhost:8080` di browser.

## Catatan Data Contoh

Alamat jalan, nomor WhatsApp (`+62 812-0000-0048`), email (`halo@ruanghening-demo.example`), domain (`https://www.ruanghening-demo.example`), titik Google Maps, tarif, profil terapis, dan kutipan pengalaman pada situs ini adalah **data contoh**. Formulir reservasi berjalan di sisi klien (tanpa database atau sistem booking otomatis).
