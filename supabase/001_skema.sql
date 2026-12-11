-- =====================================================================
-- Kedai Wulan | 001 SKEMA (tabel). Jalankan PERTAMA di Supabase > SQL Editor.
-- =====================================================================

-- Pengaturan yang bisa diubah tanpa mengubah kode
create table if not exists public.pengaturan (
  kunci text primary key,
  nilai text not null
);
insert into public.pengaturan (kunci, nilai) values
  ('harga_custom', '7000'),            -- harga satu Mochi custom
  ('batas_ready_jam', '14'),           -- ready stock hari yang sama: pesan sebelum jam ini (WIB)
  ('batas_transfer_menit', '30'),      -- bukti sah jika transfer maksimal sekian menit sebelum pesanan dikirim
  ('batas_verifikasi_menit', '15'),    -- target admin memverifikasi bukti
  ('wajib_google', '1')                -- 1 = memesan wajib akun Google, 0 = boleh akun apa saja (hanya untuk uji coba)
on conflict (kunci) do nothing;

-- Daftar admin (penjual). Diisi lewat 004_seed.sql
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table if not exists public.produk (
  id text primary key,
  nama text not null,
  tipe text not null check (tipe in ('mochi', 'lukchup')),
  harga integer not null check (harga >= 0),
  stok integer not null default 0 check (stok >= 0),
  tersedia boolean not null default true,
  khusus_jumat boolean not null default false,
  urutan integer not null default 0
);

create sequence if not exists public.nomor_pesanan_seq start with 1;

create table if not exists public.pesanan (
  id uuid primary key default gen_random_uuid(),
  nomor text not null unique default ('KW-' || lpad(nextval('public.nomor_pesanan_seq')::text, 3, '0')),
  user_id uuid not null references auth.users (id),
  nama text not null,
  whatsapp text not null,
  tanggal_ambil date not null,
  jam_ambil text not null,
  catatan text,
  acara boolean not null default false,
  po boolean not null default false,
  dp_wajib boolean not null default false,
  metode_bayar text not null check (metode_bayar in ('Transfer', 'Cash', 'Qris')),
  status_bayar text not null default 'tunai'
    check (status_bayar in ('tunai', 'verifikasi', 'ditolak', 'dp', 'terbayar', 'kedaluwarsa')),
  status text not null default 'menunggu'
    check (status in ('menunggu', 'diproses', 'selesai', 'batal')),
  total integer not null check (total >= 0),
  bayar_sekarang integer not null default 0,
  bukti_path text,
  waktu_transfer timestamptz,
  alasan text,
  dibuat_pada timestamptz not null default now()
);
create index if not exists pesanan_user_idx on public.pesanan (user_id);
create index if not exists pesanan_status_idx on public.pesanan (status);
create index if not exists pesanan_tanggal_idx on public.pesanan (tanggal_ambil);
create index if not exists pesanan_dibuat_idx on public.pesanan (dibuat_pada desc);

create table if not exists public.pesanan_item (
  id bigint generated always as identity primary key,
  pesanan_id uuid not null references public.pesanan (id) on delete cascade,
  produk_id text references public.produk (id),
  nama text not null,
  detail text,
  harga_satuan integer not null check (harga_satuan >= 0),
  jumlah integer not null check (jumlah > 0),
  custom boolean not null default false
);
create index if not exists pesanan_item_pesanan_idx on public.pesanan_item (pesanan_id);

create table if not exists public.rating (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id),
  pesanan_id uuid not null references public.pesanan (id),
  untuk text not null,
  bintang integer not null check (bintang between 1 and 5),
  komentar text,
  dibuat_pada timestamptz not null default now(),
  unique (user_id, pesanan_id, untuk)
);
