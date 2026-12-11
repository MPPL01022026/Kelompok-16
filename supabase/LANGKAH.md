# Menyambungkan Supabase (urutan wajib)

Project: https://vmpeqldtznyyxbtaioef.supabase.co
Kunci "publishable" sudah ada di `js/supabase.js` (aman untuk repo publik). JANGAN taruh kunci "secret" atau password database di repo.

## A. Database (SQL Editor, satu file per langkah, urut)
1. Buka dashboard Supabase > **SQL Editor** > New query.
2. Tempel isi `001_skema.sql` > Run. Lalu `002_fungsi.sql`, `003_kebijakan.sql`, `004_data_awal.sql`. Satu file selesai dulu baru berikutnya.
3. Kalau ada pesan error merah: salin pesannya persis dan kirim ke Claude.

## B. Akun admin (penjual)
1. **Authentication > Users > Add user > Create new user**: isi email dan password penjual, centang **Auto Confirm User**.
2. Di SQL Editor jalankan (ganti emailnya):
   insert into public.admins (user_id) select id from auth.users where email = 'EMAIL_ADMIN_DI_ATAS' on conflict do nothing;
3. Cek: `select * from public.admins;` harus ada 1 baris.

## C. Login Google (untuk pelanggan)
1. Google Cloud Console > APIs & Services > Credentials > Create credentials > **OAuth client ID** (Web application).
   Authorized redirect URI: `https://vmpeqldtznyyxbtaioef.supabase.co/auth/v1/callback`
2. Salin Client ID dan Client Secret.
3. Supabase > **Authentication > Sign In / Providers > Google**: aktifkan, tempel Client ID dan Secret > Save.
4. Supabase > **Authentication > URL Configuration**:
   - Site URL: alamat GitHub Pages kalian (https://USERNAME.github.io/NAMA-REPO/)
   - Redirect URLs, tambahkan:
     - https://USERNAME.github.io/NAMA-REPO/**
     - http://127.0.0.1:5500/**
     - http://localhost:5500/**
5. Untuk uji coba sebelum Google siap: `update public.pengaturan set nilai = '0' where kunci = 'wajib_google';`
   (kembalikan ke '1' sebelum dipakai sungguhan).

## D. Uji
1. Buka dengan Live Server (jangan klik dua kali file). Admin: `/admin/` login dengan akun langkah B.
2. Pelanggan: tambah menu ke keranjang > Pesan > masuk Google > isi form > kirim.
3. Admin: pesanan muncul di Kelola Pesanan (diperbarui tiap 30 detik).

## Aturan yang dijaga database
- Memesan wajib akun Google (`wajib_google`).
- Ready stock: pesan sebelum jam 14.00 WIB boleh diambil hari ini. Racik (PO): minimal H-2. Mochi Dubai: hanya Jumat, pesan paling lambat Rabu 18.00.
- DP 50% untuk pesanan custom atau acara (Transfer/QRIS saja).
- Bukti sah jika transfer maksimal 30 menit sebelum pesanan dikirim.
- Stok berkurang saat admin mengonfirmasi pesanan; dibatalkan setelah diproses = stok kembali.
- Rating hanya untuk pesanan yang sudah selesai.
- Pengaturan angka (harga custom, jam batas, menit) ada di tabel `pengaturan`.
