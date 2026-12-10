// Konfigurasi koneksi Supabase.
// Isi dengan nilai dari Dashboard Supabase → Project Settings → API.
//
// Kunci "anon"/"publishable" MEMANG BOLEH publik: keamanan data dijamin oleh
// Row Level Security di database. JANGAN PERNAH menaruh kunci "service_role"
// atau "secret" di sini atau di file mana pun dalam repositori.
//
// Biarkan kosong untuk menjalankan website dengan data bawaan (tanpa database).
window.KBK_CONFIG = {
  supabaseUrl: "https://teckpjusxexhscvemejf.supabase.co", // contoh: "https://abcdefghijkl.supabase.co"
  supabaseAnonKey: "sb_publishable_DRSZ5lCwnFH-p9jDaNDAGA_JnEc2dH6", // contoh: "sb_publishable_..." atau "eyJhbGciOi..."

  // Panel admin: keluar otomatis setelah sekian menit tanpa aktivitas (1–240).
  adminIdleMinutes: 30,
  // Panel admin: batas maksimum satu sesi login, dalam jam (1–24). Database juga menolak sesi
  // yang lebih tua dari public.admin_max_session() (bawaan 8 jam) — yang lebih kecil yang berlaku.
  adminMaxSessionHours: 8,
};
