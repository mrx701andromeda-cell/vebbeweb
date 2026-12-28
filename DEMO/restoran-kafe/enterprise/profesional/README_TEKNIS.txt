DOKUMENTASI TEKNIS — TEMU RASA STATIC HTML5
============================================

- Arsitektur: Pure Static HTML5 + CSS Variables + Vanilla ES5/ES6 JavaScript.
- Kompatibilitas: Berjalan langsung di browser modern (Chrome, Safari, Firefox, Edge),
  bahkan tanpa server build atau Node.js saat diunggah ke hosting statis.
- Dual Theme: Mode Terang (Archival Alabaster & Deep Forest) & Gelap (Volcanic Obsidian
  & Antique Gold) disimpan di localStorage (key: temu_rasa_theme).
- Dwibahasa: Bahasa Indonesia (default) & Inggris (key: temu_rasa_lang).
- Offline QR Code: Dibundle ke assets/js/qrcode-bundle.js agar tidak bergantung CDN luar.
- Pengujian Unit Logika: Jalankan `node --test assets/js/logic.test.mjs`.
- Kompresi Gambar: Menggunakan HTML5 Canvas WebP otomatis saat unggah di Panel Admin.
- Keamanan: Sanitasi escapeHtml() pada rendering dinamis, honeypot anti-spam pada
  formulir publik, dan pencegahan CSV formula injection pada ekspor CSV.
