-- =====================================================================
-- Kedai Wulan | 004 DATA AWAL. Jalankan KEEMPAT.
-- =====================================================================

-- Menu (harga dari desain Figma; stok awal 20, ubah lewat halaman Stok admin)
insert into public.produk (id, nama, tipe, harga, stok, tersedia, khusus_jumat, urutan) values
  ('m-marshmallow',   'Mochi Marshmallow',     'mochi',   2000, 20, true, false, 1),
  ('m-strawberry',    'Mochi Strawberry',      'mochi',   2000, 20, true, false, 2),
  ('m-mango',         'Mochi Mango',           'mochi',   5000, 20, true, false, 3),
  ('m-redvelvet',     'Mochi Red Velvet',      'mochi',   5000, 20, true, false, 4),
  ('m-strawberryjam', 'Mochi Strawberry Jam',  'mochi',   5000, 20, true, false, 5),
  ('m-dubai',         'Mochi Dubai',           'mochi',   5000, 20, true, true,  6),
  ('m-oreo',          'Mochi Oreo',            'mochi',   5000, 20, true, false, 7),
  ('leci',            'Lukchup Leci',          'lukchup', 2000, 20, true, false, 8),
  ('alpukat',         'Lukchup Alpukat',       'lukchup', 2000, 20, true, false, 9),
  ('pisang',          'Lukchup Pisang',        'lukchup', 2000, 20, true, false, 10),
  ('strawberry',      'Lukchup Strawberry',    'lukchup', 5000, 20, true, false, 11),
  ('jagung',          'Lukchup Jagung',        'lukchup', 5000, 20, true, false, 12),
  ('cabai',           'Lukchup Cabai',         'lukchup', 5000, 20, true, false, 13),
  ('peach',           'Lukchup Peach',         'lukchup', 5000, 20, true, false, 14)
on conflict (id) do update
  set nama = excluded.nama, tipe = excluded.tipe, harga = excluded.harga,
      khusus_jumat = excluded.khusus_jumat, urutan = excluded.urutan;

-- ---------------------------------------------------------------------
-- JADIKAN AKUN PENJUAL SEBAGAI ADMIN
-- 1) Buat dulu penggunanya: Authentication > Users > Add user (email + password, centang Auto Confirm).
-- 2) GANTI email di bawah dengan email itu, lalu jalankan.
-- ---------------------------------------------------------------------
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'GANTI_DENGAN_EMAIL_ADMIN'
-- on conflict do nothing;
