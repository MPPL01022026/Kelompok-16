-- =====================================================================
-- Kedai Wulan | 003 KEBIJAKAN AKSES (RLS) dan PENYIMPANAN FOTO BUKTI. Jalankan KETIGA.
-- Prinsip: pelanggan hanya melihat pesanannya sendiri, admin melihat semuanya,
-- dan semua pesanan baru hanya lewat fungsi buat_pesanan().
-- =====================================================================

alter table public.pengaturan   enable row level security;
alter table public.admins       enable row level security;
alter table public.produk       enable row level security;
alter table public.pesanan      enable row level security;
alter table public.pesanan_item enable row level security;
alter table public.rating       enable row level security;

-- cabut semua hak bawaan, lalu beri seperlunya
revoke all on public.pengaturan, public.admins, public.produk, public.pesanan,
              public.pesanan_item, public.rating from anon, authenticated;

-- PRODUK: semua orang boleh melihat menu; hanya admin mengubah stok dan ketersediaan
grant select on public.produk to anon, authenticated;
grant update (stok, tersedia) on public.produk to authenticated;
drop policy if exists produk_baca on public.produk;
create policy produk_baca on public.produk for select to anon, authenticated using (true);
drop policy if exists produk_ubah on public.produk;
create policy produk_ubah on public.produk for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- PESANAN: pemilik atau admin boleh melihat; hanya admin mengubah status
grant select on public.pesanan to authenticated;
grant update (status, status_bayar, alasan) on public.pesanan to authenticated;
drop policy if exists pesanan_baca on public.pesanan;
create policy pesanan_baca on public.pesanan for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
drop policy if exists pesanan_ubah on public.pesanan;
create policy pesanan_ubah on public.pesanan for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ITEM PESANAN
grant select on public.pesanan_item to authenticated;
drop policy if exists item_baca on public.pesanan_item;
create policy item_baca on public.pesanan_item for select to authenticated
  using (public.is_admin() or exists (
    select 1 from public.pesanan p where p.id = pesanan_id and p.user_id = auth.uid()));

-- RATING: pemilik atau admin boleh melihat (rata-rata publik lewat rating_ringkas())
grant select on public.rating to authenticated;
drop policy if exists rating_baca on public.rating;
create policy rating_baca on public.rating for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- PENGATURAN dan ADMINS: tanpa kebijakan = tidak bisa diakses dari browser
-- (diubah lewat SQL Editor oleh pemilik project)

-- ---------------------------------------------------------------------
-- Penyimpanan foto bukti pembayaran (privat)
-- Lokasi file: bukti/<id-pengguna>/<nama-file>
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bukti', 'bukti', false, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = false, file_size_limit = 5242880,
      allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

drop policy if exists bukti_unggah on storage.objects;
create policy bukti_unggah on storage.objects for insert to authenticated
  with check (bucket_id = 'bukti' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists bukti_baca on storage.objects;
create policy bukti_baca on storage.objects for select to authenticated
  using (bucket_id = 'bukti'
         and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));
