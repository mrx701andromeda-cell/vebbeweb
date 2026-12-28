# Konfigurasi & Integrasi — Alif Mahendra (D046)

| Layanan / Fitur | Status Implementasi | Data / Akun yang Dibutuhkan | Lokasi Konfigurasi | Langkah Aktivasi & Pengujian |
| --- | --- | --- | --- | --- |
| Bahasa ID / EN | **SUDAH DIKONFIGURASI** (sisi klien) | Teks final ID & EN milik pemilik | `assets/js/translations.js` | Edit blok `id` dan `en`, lalu uji tombol ID/EN & refresh halaman |
| Tombol & Tautan WhatsApp | **SUDAH DIKONFIGURASI** (nomor demo) | Nomor WA aktif format internasional tanpa `+` | `assets/js/translations.js` (`whatsappNumber`) + HTML `wa.me/` | Ganti `6281234567890` di seluruh file, klik tombol di HP & desktop |
| Google Maps Embed | **SUDAH DIKONFIGURASI** (lokasi demo) | Alamat / URL semat Google Maps asli | `index.html` (`<iframe class="map-frame">`) | Ambil kode *Embed a map* dari Google Maps, ganti nilai `src`, periksa tampilan peta |
| Media Sosial (LinkedIn, IG, Dribbble) | **WAJIB DIGANTI** (tautan demo) | URL akun resmi pemilik | `assets/js/translations.js` + footer 6 halaman HTML | Ganti tautan `*-demo`, uji klik ke tab baru |
| Formulir Diskusi Proyek | **FRONTEND-ONLY (BELUM TERHUBUNG SERVER)** | Endpoint pihak ketiga (mis. Formspree/backend) jika ingin email otomatis | `assets/js/main.js` (`[data-inquiry-form]`) | Saat ini hanya memvalidasi dan menyiapkan tautan WhatsApp; sambungkan endpoint hanya jika layanan backend ditambahkan |
| Google Search Console | **BUTUH AKUN EKSTERNAL** | Akun GSC & domain final HTTPS | Verifikasi DNS / meta tag sebelum `</head>` + `sitemap.xml` | Verifikasi properti setelah domain aktif, lalu kirim URL `sitemap.xml` |
| Google Analytics / Tag Manager | **TIDAK DIGUNAKAN** | Measurement ID resmi (opsional) | Sebelum `</head>` di 6 halaman HTML | Tidak dipasang secara default; tambahkan hanya jika pemilik meminta |
| Database / CMS / Login | **TIDAK TERMASUK DALAM PAKET** | — | — | Di luar lingkup paket *Business Web Basic* |
