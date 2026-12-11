Kedai Wulan - Mochi & Lukchup

ALAMAT APLIKASI (GitHub Pages)
- Pelanggan : https://mppl01022026.github.io/Kelompok-16/
- Admin     : https://mppl01022026.github.io/Kelompok-16/admin/
- Login demo admin (data contoh, bukan sistem sungguhan): admin@kedaiwulan.com / wulan123
- Kalau tampilan masih lama, tekan Ctrl + Shift + R (cache browser).

DUA APLIKASI TERPISAH dalam satu repo:
- index.html        : aplikasi PELANGGAN   (alamat: /)
- admin/index.html  : aplikasi ADMIN       (alamat: /admin/)

Jalankan lokal: buka dengan Live Server (VS Code), lalu buka / dan /admin/.
GitHub Pages: https://USERNAME.github.io/NAMA-REPO/  dan  .../admin/

Struktur:
- core.js, js/api.js, style.css : dipakai bersama (router, data toko, koneksi data, tema)
- pages/*.js          : layar PELANGGAN (satu file = satu layar Figma)
- admin/pages/*.js    : layar ADMIN
- admin/admin.css     : gaya khusus admin
- index.html dan admin/index.html masing-masing mengatur daftar script dan menu bawahnya (window.NAV)
- versi-lama/         : versi sebelumnya (Customizer 2D, Analytics Dashboard, Pesan Banyak, katalog mochi)

Menambah layar: salin pages/_template.js (atau admin/pages/*), daftarkan <script> di index.html
yang sesuai, dan tambahkan ke window.NAV kalau perlu di menu bawah.
Pindah layar: <a href="#/nama">. Admin dan pelanggan punya rute sendiri-sendiri.

PENTING: memisahkan file TIDAK membuat admin aman. Keamanan data dijaga oleh login + RLS di Supabase.
