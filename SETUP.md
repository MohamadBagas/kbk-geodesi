# Panduan setup — KBK Geodesi (website + admin)

Website tetap di-hosting di **GitHub Pages**. Data, login admin, dan foto disimpan di **Supabase** (paket gratis cukup).
Sebelum langkah 1–6 selesai, website tetap berjalan dengan data bawaan.

## 1. Buat proyek Supabase
1. Daftar di https://supabase.com → **New project** (region: Singapore).
2. Buka **SQL Editor**, tempel isi `supabase/migrations/20261204000000_init.sql`, lalu klik **Run**.
3. Tempel isi `supabase/seed.sql`, lalu **Run**. Langkah ini mengisi data awal: 29 kegiatan, 14 dosen, 3 lab, 7 fasilitas, 8 mitra, teks situs, dan 9 portofolio dalam status draf.
   Setelah itu jalankan `seed_private.sql` dari paket terpisah (**KBK-PRIVATE**) untuk mengisi kolom internal portofolio. **File itu jangan pernah di-commit ke GitHub** karena berisi nilai dana dan status HKI. Setelah dijalankan, simpan file tersebut di tempat aman atau hapus.
4. Daftarkan diri Anda sebagai owner pertama:
   ```sql
   insert into public.admins (email, role, name) values ('email.anda@ugm.ac.id', 'owner', 'Nama Anda');
   ```

## 2. Login Google khusus akun UGM
1. Di Google Cloud Console → **APIs & Services → Credentials** → buat **OAuth client ID** (Web application).
   - Authorized redirect URI: `https://<ref-proyek>.supabase.co/auth/v1/callback`
2. Di Supabase, buka **Authentication → Sign In / Providers → Google**. Aktifkan, lalu isi Client ID dan Secret.
3. Masih di halaman **Providers**, **matikan provider Email**. Hanya login Google yang diizinkan, dan database juga menolak login selain Google.
4. Buka **Authentication → URL Configuration**:
   - Site URL: `https://mohamadbagas.github.io/kbk-geodesi/`
   - Redirect URLs: `https://mohamadbagas.github.io/kbk-geodesi/admin/`
5. Buka **Authentication → Hooks → Before User Created**, pilih Postgres function `public.hook_before_user_created`. Dengan hook ini, akun Google yang tidak ada di daftar admin bahkan tidak bisa dibuat.

## 3. Terjemahan otomatis (Gemini)
1. Buka https://aistudio.google.com/apikey dan login dengan akun Google Anda. Klik **Create API key**, lalu salin kuncinya.
   Langganan Gemini Pro/Google AI Pro **tidak** otomatis berlaku untuk API key, karena kuotanya hanya untuk antarmuka AI Studio. API key memakai tier gratis Gemini API, atau tier berbayar jika Cloud Billing diaktifkan. Pelanggan AI Pro dengan Cloud Billing bisa mendapat kredit Cloud bulanan lewat Google Developer Program.
2. Di Supabase, buka **Edge Functions → Secrets** dan tambahkan:
   - `GEMINI_API_KEY` = kunci dari langkah 1
   - `ALLOWED_ORIGINS` = `https://mohamadbagas.github.io`
   - (opsional) `GEMINI_MODEL` = nama model. Bawaannya `gemini-flash-latest`, yang selalu menunjuk ke model Flash terbaru. Flash sudah cukup untuk terjemahan; model Pro lebih lambat dan lebih mahal.
3. Buat fungsi `translate` (Edge Functions → Deploy a new function → Via Editor), tempel isi `supabase/functions/translate/index.ts`, lalu klik Deploy.
   Atau lewat terminal: `npx supabase functions deploy translate`.

DeepL atau Google Cloud Translation tetap bisa dipakai: isi `DEEPL_API_KEY` atau `GOOGLE_TRANSLATE_API_KEY`. Jika ada lebih dari satu kunci, urutannya Gemini → DeepL → Google. Urutan ini bisa dipaksa dengan `TRANSLATE_PROVIDER`.

Catatan privasi: pada tier gratis, Google dapat memakai teks yang dikirim untuk meningkatkan produknya. Yang dikirim hanya isi publik (judul, deskripsi, kolom publik portofolio), tidak pernah kolom INTERNAL. Jika ingin teks draf tidak dipakai Google, aktifkan Cloud Billing (tier berbayar).

## 4. Hubungkan website
Isi `assets/config.js` dengan nilai dari **Project Settings → API**: Project URL dan kunci `anon`/`publishable`.
Kunci ini memang publik. **Jangan pernah** memasukkan kunci `service_role`/`secret` ke repo.

## 5. Unggah ke GitHub
Commit semua file, lalu push. Admin panel bisa dibuka di `https://mohamadbagas.github.io/kbk-geodesi/admin/`.

## 6. Pindahkan data lama dan rapikan
1. Di admin, buka **Impor Google Sheets** → **Impor**. Data dari keempat Sheet lama akan disalin ke database.
2. Setelah datanya dicek, **hentikan publikasi** keempat Google Sheets (File → Share → Publish to web → Stop publishing).
3. Buka **Terjemahan massal**, jalankan untuk setiap tabel, lalu tinjau hasilnya. Hasil terjemahan mesin ditandai kuning.
4. Buka **Portofolio**, tinjau kesembilan entri, lalu centang **Tayangkan** untuk yang sudah siap.

## Mengubah tampilan
- Gaya/CSS diubah lewat `assets/site.src.css`, lalu dibangun ulang dengan:
  `npx tailwindcss@3 -i assets/site.src.css -o assets/site.css --minify`
- Logika website ada di `assets/app.js`, sedangkan logika admin ada di `assets/admin.js`.

## Pengujian (opsional, butuh PostgreSQL 15+)
`./tests/run_db_tests.sh` menjalankan 27 uji hak akses (RLS) dan memuat data awal.
