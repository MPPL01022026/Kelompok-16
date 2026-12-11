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


-- =====================================================================
-- Kedai Wulan | 002 FUNGSI dan ATURAN. Jalankan KEDUA.
-- Semua aturan bisnis dijaga di sini (bukan di browser): H-2, Jumat, DP, 30 menit, stok.
-- =====================================================================

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (select 1 from public.admins a where a.user_id = auth.uid());
$$;

create or replace function public.pengaturan_int(k text, standar integer)
returns integer
language sql stable security definer
set search_path = public
as $$
  select coalesce((select nilai::integer from public.pengaturan where kunci = k), standar);
$$;

-- ---------------------------------------------------------------------
-- Pelanggan membuat pesanan. Harga dihitung ulang di server.
-- ---------------------------------------------------------------------
create or replace function public.buat_pesanan(p jsonb)
returns jsonb
language plpgsql security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_sekarang timestamp := (now() at time zone 'Asia/Jakarta');
  v_hari date := (now() at time zone 'Asia/Jakarta')::date;
  v_item jsonb;
  v_prod public.produk%rowtype;
  v_jml integer;
  v_total integer := 0;
  v_custom boolean := false;
  v_dubai boolean := false;
  v_acara boolean := coalesce((p ->> 'acara')::boolean, false);
  v_metode text := p ->> 'metode';
  v_tgl date;
  v_min date;
  v_jum date;
  v_rabu timestamp;
  v_batas integer := public.pengaturan_int('batas_ready_jam', 14);
  v_harga_custom integer := public.pengaturan_int('harga_custom', 7000);
  v_menit integer := public.pengaturan_int('batas_transfer_menit', 30);
  v_dp boolean;
  v_bayar integer;
  v_wkt timestamptz;
  v_selisih numeric;
  v_id uuid := gen_random_uuid();
  v_nomor text;
  v_status_bayar text;
  v_nama text := btrim(coalesce(p ->> 'nama', ''));
  v_wa text := regexp_replace(coalesce(p ->> 'whatsapp', ''), '[^0-9+]', '', 'g');
  v_jam text := coalesce(p ->> 'jam', '');
begin
  if v_uid is null then
    raise exception 'Silakan masuk dulu';
  end if;
  if public.pengaturan_int('wajib_google', 1) = 1
     and coalesce(auth.jwt() -> 'app_metadata' ->> 'provider', '') <> 'google' then
    raise exception 'Pesan hanya bisa lewat akun Google';
  end if;
  if length(v_nama) < 2 then
    raise exception 'Nama belum diisi';
  end if;
  if v_wa !~ '^(\+?62|0)8[0-9]{7,12}$' then
    raise exception 'Nomor WhatsApp tidak valid';
  end if;
  if v_metode is null or v_metode not in ('Transfer', 'Cash', 'Qris') then
    raise exception 'Metode pembayaran tidak valid';
  end if;
  if v_jam !~ '^[0-2][0-9]:[0-5][0-9]$' then
    raise exception 'Jam pengambilan tidak valid';
  end if;
  begin
    v_tgl := (p ->> 'tanggal')::date;
  exception when others then
    raise exception 'Tanggal pengambilan tidak valid';
  end;
  if coalesce(jsonb_typeof(p -> 'items'), '') <> 'array' or jsonb_array_length(p -> 'items') = 0 then
    raise exception 'Keranjang kosong';
  end if;

  -- hitung total dan cek stok
  for v_item in select value from jsonb_array_elements(p -> 'items') loop
    v_jml := coalesce((v_item ->> 'jumlah')::integer, 0);
    if v_jml < 1 or v_jml > 99 then
      raise exception 'Jumlah item tidak valid';
    end if;
    if coalesce((v_item ->> 'custom')::boolean, false) then
      v_custom := true;
      v_total := v_total + v_harga_custom * v_jml;
    else
      select * into v_prod from public.produk where id = v_item ->> 'produk_id';
      if not found then
        raise exception 'Produk tidak ditemukan';
      end if;
      if (not v_prod.tersedia) or v_prod.stok < v_jml then
        raise exception '% sedang habis atau stok tidak cukup', v_prod.nama;
      end if;
      if v_prod.khusus_jumat then
        v_dubai := true;
      end if;
      v_total := v_total + v_prod.harga * v_jml;
    end if;
  end loop;

  -- DP: hanya pesanan custom atau acara
  v_dp := v_custom or v_acara;
  if v_dp and v_metode = 'Cash' then
    raise exception 'Pesanan custom atau acara wajib DP lewat Transfer atau QRIS';
  end if;

  -- Jadwal: PO (ada custom) minimal H-2. Ready stock: sebelum jam batas = hari ini, lewat itu = besok.
  if v_custom then
    v_min := v_hari + 2;
  elsif v_sekarang::time < make_time(v_batas, 0, 0) then
    v_min := v_hari;
  else
    v_min := v_hari + 1;
  end if;
  -- Mochi Dubai: hanya Jumat, pesan paling lambat Rabu 18.00
  if v_dubai then
    v_jum := v_min;
    while extract(isodow from v_jum) <> 5 loop
      v_jum := v_jum + 1;
    end loop;
    v_rabu := (v_jum - 2)::timestamp + interval '18 hours';
    if v_sekarang > v_rabu then
      v_jum := v_jum + 7;
    end if;
    v_min := v_jum;
  end if;
  if v_tgl < v_min then
    raise exception 'Tanggal pengambilan paling cepat %', to_char(v_min, 'DD-MM-YYYY');
  end if;
  if v_dubai and extract(isodow from v_tgl) <> 5 then
    raise exception 'Mochi Dubai hanya bisa diambil hari Jumat';
  end if;
  if v_tgl = v_hari and split_part(v_jam, ':', 1)::integer <= extract(hour from v_sekarang)::integer then
    raise exception 'Jam pengambilan hari ini sudah lewat';
  end if;

  -- Pembayaran
  if v_metode in ('Transfer', 'Qris') then
    if coalesce(p ->> 'bukti_path', '') = '' then
      raise exception 'Bukti pembayaran belum diunggah';
    end if;
    if split_part(p ->> 'bukti_path', '/', 1) <> v_uid::text then
      raise exception 'Bukti pembayaran tidak valid';
    end if;
    begin
      v_wkt := (p ->> 'waktu_transfer')::timestamptz;
    exception when others then
      raise exception 'Jam transfer tidak valid';
    end;
    if v_wkt is null then
      raise exception 'Jam transfer belum diisi';
    end if;
    v_selisih := extract(epoch from (now() - v_wkt)) / 60;
    if v_selisih < -1 or v_selisih > v_menit then
      raise exception 'Bukti hanya sah jika transfer dilakukan maksimal % menit sebelum pesanan dikirim', v_menit;
    end if;
    v_bayar := case when v_dp then ceil(v_total / 2.0)::integer else v_total end;
    v_status_bayar := 'verifikasi';
  else
    v_bayar := 0;
    v_status_bayar := 'tunai';
  end if;

  insert into public.pesanan (
    id, user_id, nama, whatsapp, tanggal_ambil, jam_ambil, catatan, acara, po, dp_wajib,
    metode_bayar, status_bayar, total, bayar_sekarang, bukti_path, waktu_transfer
  ) values (
    v_id, v_uid, v_nama, v_wa, v_tgl, v_jam, nullif(btrim(coalesce(p ->> 'catatan', '')), ''), v_acara, v_custom, v_dp,
    v_metode, v_status_bayar, v_total, v_bayar, nullif(p ->> 'bukti_path', ''), v_wkt
  ) returning nomor into v_nomor;

  for v_item in select value from jsonb_array_elements(p -> 'items') loop
    v_jml := (v_item ->> 'jumlah')::integer;
    if coalesce((v_item ->> 'custom')::boolean, false) then
      insert into public.pesanan_item (pesanan_id, nama, detail, harga_satuan, jumlah, custom)
      values (v_id, left(coalesce(nullif(v_item ->> 'nama', ''), 'Mochi Custom'), 80), left(v_item ->> 'detail', 200), v_harga_custom, v_jml, true);
    else
      select * into v_prod from public.produk where id = v_item ->> 'produk_id';
      insert into public.pesanan_item (pesanan_id, produk_id, nama, harga_satuan, jumlah, custom)
      values (v_id, v_prod.id, v_prod.nama, v_prod.harga, v_jml, false);
    end if;
  end loop;

  return jsonb_build_object(
    'id', v_id, 'nomor', v_nomor, 'total', v_total,
    'bayar_sekarang', v_bayar, 'status_bayar', v_status_bayar, 'dp_wajib', v_dp
  );
end;
$$;

-- ---------------------------------------------------------------------
-- Stok berkurang saat admin MENGONFIRMASI pesanan (menunggu -> diproses).
-- Dibatalkan setelah diproses = stok dikembalikan.
-- ---------------------------------------------------------------------
create or replace function public.pesanan_perubahan()
returns trigger
language plpgsql security definer
set search_path = public
as $$
declare
  r record;
begin
  if old.status = 'menunggu' and new.status = 'diproses' then
    if new.status_bayar in ('verifikasi', 'ditolak', 'kedaluwarsa') then
      raise exception 'Verifikasi pembayaran dulu';
    end if;
    for r in select produk_id, nama, jumlah from public.pesanan_item
             where pesanan_id = new.id and produk_id is not null loop
      update public.produk
         set stok = stok - r.jumlah,
             tersedia = case when stok - r.jumlah <= 0 then false else tersedia end
       where id = r.produk_id and stok >= r.jumlah;
      if not found then
        raise exception 'Stok % tidak cukup untuk dikonfirmasi', r.nama;
      end if;
    end loop;
  elsif old.status = 'diproses' and new.status = 'batal' then
    for r in select produk_id, jumlah from public.pesanan_item
             where pesanan_id = new.id and produk_id is not null loop
      update public.produk set stok = stok + r.jumlah where id = r.produk_id;
    end loop;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_pesanan_perubahan on public.pesanan;
create trigger trg_pesanan_perubahan
  before update of status on public.pesanan
  for each row execute function public.pesanan_perubahan();

-- ---------------------------------------------------------------------
-- Rating hanya untuk pesanan yang sudah selesai dan belum dinilai
-- ---------------------------------------------------------------------
create or replace function public.beri_rating(p_untuk text, p_bintang integer, p_komentar text)
returns void
language plpgsql security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_pid uuid;
begin
  if v_uid is null then
    raise exception 'Silakan masuk dulu';
  end if;
  if p_bintang is null or p_bintang < 1 or p_bintang > 5 then
    raise exception 'Bintang harus 1 sampai 5';
  end if;
  select p.id into v_pid
    from public.pesanan p
   where p.user_id = v_uid
     and p.status = 'selesai'
     and (p_untuk like 'Kedai Wulan%'
          or exists (select 1 from public.pesanan_item i where i.pesanan_id = p.id and i.nama = p_untuk))
     and not exists (select 1 from public.rating r
                      where r.user_id = v_uid and r.pesanan_id = p.id and r.untuk = p_untuk)
   order by p.dibuat_pada desc
   limit 1;
  if v_pid is null then
    raise exception 'Rating hanya untuk pesanan yang sudah selesai dan belum kamu nilai';
  end if;
  insert into public.rating (user_id, pesanan_id, untuk, bintang, komentar)
  values (v_uid, v_pid, left(p_untuk, 80), p_bintang, nullif(left(coalesce(p_komentar, ''), 140), ''));
end;
$$;

-- ---------------------------------------------------------------------
-- Data publik untuk Beranda: rata-rata rating dan Top 3 minggu ini
-- ---------------------------------------------------------------------
create or replace function public.rating_ringkas()
returns jsonb
language sql stable security definer
set search_path = public
as $$
  select jsonb_build_object('rata', round(coalesce(avg(bintang), 0), 1), 'jumlah', count(*))
    from public.rating where untuk like 'Kedai Wulan%';
$$;

create or replace function public.top_produk()
returns jsonb
language sql stable security definer
set search_path = public
as $$
  select coalesce(jsonb_agg(jsonb_build_object('produk_id', t.produk_id, 'nama', t.nama, 'terjual', t.jml) order by t.jml desc), '[]'::jsonb)
    from (
      select i.produk_id, i.nama, sum(i.jumlah)::integer as jml
        from public.pesanan_item i
        join public.pesanan p on p.id = i.pesanan_id
       where p.status <> 'batal' and i.produk_id is not null
         and p.dibuat_pada >= now() - interval '7 days'
       group by i.produk_id, i.nama
       order by 3 desc
       limit 3
    ) t;
$$;

-- ---------------------------------------------------------------------
-- Ringkasan Beranda Admin
-- ---------------------------------------------------------------------
create or replace function public.admin_ringkasan()
returns jsonb
language plpgsql security definer
set search_path = public
as $$
declare
  v_mulai timestamptz := (date_trunc('week', now() at time zone 'Asia/Jakarta')) at time zone 'Asia/Jakarta';
  v_lalu timestamptz := ((date_trunc('week', now() at time zone 'Asia/Jakarta')) at time zone 'Asia/Jakarta') - interval '7 days';
  v_omzet integer;
  v_omzet_lalu integer;
  v_total integer;
  v_baru integer;
  v_pending integer;
  v_naik numeric;
  v_top jsonb;
  v_harian jsonb;
begin
  if not public.is_admin() then
    raise exception 'Khusus admin';
  end if;
  select coalesce(sum(total), 0), count(*) into v_omzet, v_total
    from public.pesanan where status <> 'batal' and dibuat_pada >= v_mulai;
  select coalesce(sum(total), 0) into v_omzet_lalu
    from public.pesanan where status <> 'batal' and dibuat_pada >= v_lalu and dibuat_pada < v_mulai;
  select count(*) into v_pending from public.pesanan where status = 'menunggu';
  select count(*) into v_baru from public.pesanan
   where dibuat_pada >= now() - interval '24 hours' and status <> 'batal';
  v_naik := case when v_omzet_lalu > 0
                 then round((v_omzet - v_omzet_lalu) * 100.0 / v_omzet_lalu, 1)
                 else null end;
  select jsonb_build_object('name', t.nama, 'box', t.jml) into v_top
    from (
      select i.nama, sum(i.jumlah)::integer as jml
        from public.pesanan_item i
        join public.pesanan p on p.id = i.pesanan_id
       where p.status <> 'batal' and p.dibuat_pada >= v_mulai
       group by i.nama
       order by 2 desc
       limit 1
    ) t;
  select coalesce(jsonb_agg(jsonb_build_array(h.label, coalesce(s.jml, 0)) order by h.n), '[]'::jsonb)
    into v_harian
    from (values (0, 'Sen'), (1, 'Sel'), (2, 'Rab'), (3, 'Kam'), (4, 'Jum'), (5, 'Sab'), (6, 'Min')) as h(n, label)
    left join (
      select (extract(isodow from (dibuat_pada at time zone 'Asia/Jakarta'))::integer - 1) as n,
             sum(total)::integer as jml
        from public.pesanan
       where status <> 'batal' and dibuat_pada >= v_mulai
       group by 1
    ) s on s.n = h.n;
  return jsonb_build_object(
    'omzet', v_omzet, 'omzetNaik', v_naik, 'totalPesanan', v_total, 'pesananBaru', v_baru,
    'pending', v_pending, 'growth', v_naik, 'terlaris', v_top, 'harian', v_harian
  );
end;
$$;

-- ---------------------------------------------------------------------
-- Hak menjalankan fungsi
-- ---------------------------------------------------------------------
revoke all on function public.is_admin() from public, anon, authenticated;
revoke all on function public.pengaturan_int(text, integer) from public, anon, authenticated;
revoke all on function public.buat_pesanan(jsonb) from public, anon, authenticated;
revoke all on function public.beri_rating(text, integer, text) from public, anon, authenticated;
revoke all on function public.admin_ringkasan() from public, anon, authenticated;
revoke all on function public.rating_ringkas() from public, anon, authenticated;
revoke all on function public.top_produk() from public, anon, authenticated;
revoke all on function public.pesanan_perubahan() from public, anon, authenticated;

grant execute on function public.is_admin() to authenticated;
grant execute on function public.buat_pesanan(jsonb) to authenticated;
grant execute on function public.beri_rating(text, integer, text) to authenticated;
grant execute on function public.admin_ringkasan() to authenticated;
grant execute on function public.rating_ringkas() to anon, authenticated;
grant execute on function public.top_produk() to anon, authenticated;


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


