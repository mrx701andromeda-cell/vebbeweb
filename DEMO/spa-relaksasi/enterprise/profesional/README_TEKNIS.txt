README TEKNIS — SELA WELLNESS
=============================

Arsitektur
----------
- Pure static HTML5 + CSS3 custom properties + Vanilla JS (zero bundler/framework required).
- Typography: Cormorant Garamond (display serif), DM Sans (body), IBM Plex Mono (kode/durasi/harga).
- Motion: Breathing water ripple CSS keyframes dengan dukungan penuh @media (prefers-reduced-motion: reduce).
- Storage key demo: sela_wellness_cms_v1 | Session key admin: sela_wellness_admin_session_v1 (30 menit).

Pencegahan Double-Booking
-------------------------
- Frontend (assets/js/script.js): fungsi checkTherapistConflict() menonaktifkan slot waktu yang bertabrakan berdasarkan terapis + tanggal + durasi total (treatment + add-on).
- Backend SQL (database/schema.sql): constraint PostgreSQL `btree_gist` `no_therapist_double_booking` menjamin tidak ada dua booking aktif yang tumpang tindih pada terapis yang sama.

Cek Status Publik Aman
----------------------
- Gunakan RPC `lookup_booking_status(p_code)` agar tamu hanya dapat melihat status kode miliknya tanpa membuka seluruh daftar reservasi tamu lain.
