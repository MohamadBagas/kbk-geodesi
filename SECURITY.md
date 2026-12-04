# Keamanan — KBK Geodesi

## Temuan audit (versi lama) dan perbaikannya
| # | Temuan | Risiko | Perbaikan |
|---|--------|--------|-----------|
| 1 | Dokumen portofolio memuat nilai dana/kontrak, HKI/paten yang belum terdaftar, dan "hambatan" yang bersifat pribadi | Bocornya data internal; kebaruan paten bisa gugur | Kolom sensitif dipindah ke tabel `portfolio_private` yang **tidak punya akses publik sama sekali**. Semua portofolio masuk sebagai **draf** |
| 2 | Google Sheets yang dipublikasikan bisa dibaca siapa saja di **semua kolom**, dan siapa pun yang punya hak edit Sheet bisa mengubah website | Kebocoran data, perubahan tanpa jejak | Data dipindah ke Supabase. Penulisan hanya oleh admin yang tercatat, dan setiap perubahan masuk `audit_log`. Publikasi Sheets dihentikan setelah impor |
| 3 | Fallback lewat proxy pihak ketiga (`corsproxy.io`, `allorigins.win`) | Isi, link, atau gambar bisa dipalsukan oleh server proxy | Proxy dihapus. Data diambil langsung dari Supabase |
| 4 | Skrip CDN tanpa pengunci versi dan tanpa SRI (Tailwind Play CDN, d3@7, topojson@3) | Jika CDN dibobol, kode penyerang berjalan di website | Semua pustaka disimpan lokal dengan versi terkunci (`assets/vendor/VERSIONS.txt`). Tailwind dibangun menjadi CSS statis |
| 5 | Tidak ada Content-Security-Policy; handler `onerror` ditulis inline | XSS lebih mudah dieksploitasi | CSP ketat (`script-src 'self'`) di kedua halaman. Semua `onerror` inline diganti event listener |

## Model keamanan saat ini
- **Pengunjung** memakai kunci `anon` yang memang publik. Row Level Security hanya mengizinkan membaca baris yang `published = true`. Pengunjung tidak bisa menulis, dan tidak bisa membaca `portfolio_private`, `admins`, maupun `audit_log`.
- **Admin** harus memenuhi dua syarat: email `@ugm.ac.id`/`@mail.ugm.ac.id` ada di tabel `admins`, **dan** login lewat Google. Keduanya dicek oleh fungsi `is_admin()` di database, bukan di browser.
- **Owner** bisa menambah atau mencabut admin. Owner terakhir tidak bisa dihapus.
- **Validasi di database**: URL wajib `http(s)` (menolak `javascript:`), kunci bahasa hanya `id/en/zh/ja`, panjang teks dibatasi, dan ikon dibatasi pada pola Font Awesome.
- **Foto** maksimal 5 MB, hanya JPEG/PNG/WebP (SVG ditolak). Sebelum diunggah, foto dikompres ulang di browser sehingga metadata EXIF/GPS terbuang.
- **Terjemahan** berjalan lewat Edge Function yang hanya bisa dipanggil admin. API key-nya (Gemini/DeepL) tersimpan di server. Kolom INTERNAL portofolio tidak pernah dikirim ke layanan terjemahan.
- **Admin panel** menampilkan data hanya lewat `textContent` (tidak pernah `innerHTML`), memakai kunci optimistis agar perubahan dua admin tidak saling menimpa, dan keluar otomatis setelah 60 menit tanpa aktivitas.

## Hal yang perlu Anda lakukan
- Cek siapa saja yang punya akses edit ke 4 Google Sheets lama, lalu hentikan publikasinya setelah impor.
- Aktifkan 2-Step Verification di akun Google para admin.
- Jangan pernah commit kunci `service_role`, API key Gemini, atau API key DeepL ke GitHub.
- Tinjau setiap portofolio sebelum mencentang **Tayangkan**.

## Keterbatasan
GitHub Pages tidak bisa mengirim header HTTP khusus, sehingga `frame-ancestors`/`X-Frame-Options` (anti-clickjacking) tidak bisa dipasang lewat meta tag. Jika suatu saat butuh perlindungan itu, gunakan hosting seperti Cloudflare Pages atau Netlify yang mendukung file `_headers`.
