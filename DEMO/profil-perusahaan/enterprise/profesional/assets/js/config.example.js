/**
 * ASTRA NUSA — KONFIGURASI LINGKUNGAN (CONTOH)
 * Salin file ini menjadi config.js setelah Anda menyiapkan kredensial Supabase.
 * PENTING: Jangan pernah menaruh service_role key atau kunci rahasia server di frontend!
 * Hanya gunakan SUPABASE_URL dan SUPABASE_ANON_KEY (public anon key dengan RLS aktif).
 */

window.ASTRA_CONFIG = {
  // Ubah ke 'supabase' setelah database/schema.sql & policies.sql dijalankan
  mode: 'demo',

  // Kredensial publik Supabase (aman di sisi klien bila RLS aktif)
  supabaseUrl: '',
  supabaseAnonKey: '',
  storageBucketPublic: 'astra-media',
  storageBucketPrivateCv: 'astra-private-cv',

  // Identitas & Domain (ganti saat publikasi)
  siteUrl: 'https://www.contoh-astranusa.co.id',
  brandName: 'Astra Nusa',
  legalName: 'PT Astra Nusa Persada (Contoh)',
  whatsappNumber: '6281234567890',
  phoneDisplay: '+62 21 5098 1200 (Contoh)',
  emailCorporate: 'sekretariat@contoh-astranusa.co.id',

  // Batas paket Enterprise Professional
  maxUniquePhotos: 30,
  maxVideoEmbeds: 3,
  sessionTimeoutMinutes: 30,

  // Integrasi analitik opsional (biarkan kosong jika belum digunakan)
  ga4MeasurementId: '',
  metaPixelId: '',
  gscVerificationToken: ''
};
