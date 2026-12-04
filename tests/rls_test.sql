-- Uji hak akses (RLS). Jalankan setelah supabase_shim.sql + migrasi.
-- Setiap blok mencetak PASS/FAIL. Hasil akhir: jumlah FAIL harus 0.
\set ON_ERROR_STOP 0
create temp table results (name text, ok boolean);
grant all on results to anon, authenticated;

-- Data awal (sebagai superuser, melewati RLS)
insert into public.admins (email, role) values ('owner@ugm.ac.id', 'owner'), ('editor@mail.ugm.ac.id', 'editor');
insert into public.activities (category, title, published, source_key)
  values ('project', '{"id":"Tayang"}', true, 't1'), ('project', '{"id":"Draf"}', false, 't2');
insert into public.portfolios (slug, unit, published) values ('p1', '{"id":"Grup A"}', true), ('p2', '{"id":"Grup B"}', false);
insert into public.portfolio_private (portfolio_id, funding)
  select id, 'Rp500.000.000' from public.portfolios where slug = 'p1';

create or replace function pg_temp.as_user(claims text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', claims, false);
end $$;

-- ===== 1. Pengunjung (anon) =====
set role anon;
select pg_temp.as_user('{}');
insert into results select 'anon hanya melihat yang tayang', (select count(*) from public.activities) = 1;
insert into results select 'anon tidak melihat portofolio draf', (select count(*) from public.portfolios) = 1;
do $$ begin
  perform * from public.portfolio_private;
  insert into results values ('anon tidak bisa baca portfolio_private', false);
exception when insufficient_privilege then
  insert into results values ('anon tidak bisa baca portfolio_private', true);
end $$;
do $$ begin
  insert into public.activities (category, title) values ('project', '{"id":"hack"}');
  insert into results values ('anon tidak bisa menulis', false);
exception when insufficient_privilege then
  insert into results values ('anon tidak bisa menulis', true);
end $$;
do $$ begin
  perform * from public.admins;
  insert into results values ('anon tidak bisa lihat daftar admin', false);
exception when insufficient_privilege then
  insert into results values ('anon tidak bisa lihat daftar admin', true);
end $$;
insert into results select 'anon: is_admin() = false', not public.is_admin();
reset role;

-- ===== 2. Pengguna login Google tapi bukan admin =====
set role authenticated;
select pg_temp.as_user('{"email":"orang@gmail.com","app_metadata":{"provider":"google"}}');
insert into results select 'non-admin hanya melihat yang tayang', (select count(*) from public.activities) = 1;
insert into results select 'non-admin: portfolio_private kosong', (select count(*) from public.portfolio_private) = 0;
do $$ begin
  insert into public.activities (category, title) values ('project', '{"id":"hack"}');
  insert into results values ('non-admin tidak bisa menulis', false);
exception when insufficient_privilege then
  insert into results values ('non-admin tidak bisa menulis', true);
end $$;
update public.activities set title = '{"id":"diubah"}' where source_key = 't1';
insert into results select 'non-admin tidak bisa mengubah', (select title->>'id' from public.activities where source_key = 't1') = 'Tayang';
do $$ begin
  insert into storage.objects (bucket_id, name) values ('media', 'x.jpg');
  insert into results values ('non-admin tidak bisa unggah foto', false);
exception when insufficient_privilege then
  insert into results values ('non-admin tidak bisa unggah foto', true);
end $$;
reset role;

-- ===== 3. Email admin, tapi login pakai email/password (bukan Google) =====
set role authenticated;
select pg_temp.as_user('{"email":"editor@mail.ugm.ac.id","app_metadata":{"provider":"email"}}');
insert into results select 'admin via email/password ditolak', not public.is_admin();
do $$ begin
  insert into public.activities (category, title) values ('project', '{"id":"x"}');
  insert into results values ('login non-Google tidak bisa menulis', false);
exception when insufficient_privilege then
  insert into results values ('login non-Google tidak bisa menulis', true);
end $$;
reset role;

-- ===== 4. Editor (Google) =====
set role authenticated;
select pg_temp.as_user('{"email":"EDITOR@mail.ugm.ac.id","app_metadata":{"provider":"google"}}');
insert into results select 'editor melihat draf juga', (select count(*) from public.activities) = 2;
insert into results select 'editor bisa baca portfolio_private', (select count(*) from public.portfolio_private) = 1;
do $$ begin
  insert into public.activities (category, title, source_key) values ('research', '{"id":"Baru","zh":"新"}', 't3');
  insert into results values ('editor bisa menambah', true);
exception when others then
  insert into results values ('editor bisa menambah', false);
end $$;
do $$ begin
  insert into storage.objects (bucket_id, name) values ('media', 'foto.jpg');
  insert into results values ('editor bisa unggah foto', true);
exception when others then
  insert into results values ('editor bisa unggah foto', false);
end $$;
do $$ begin
  insert into public.admins (email) values ('baru@ugm.ac.id');
  insert into results values ('editor tidak bisa menambah admin', false);
exception when insufficient_privilege then
  insert into results values ('editor tidak bisa menambah admin', true);
end $$;
do $$ begin
  update public.activities set link = 'javascript:alert(1)' where source_key = 't3';
  insert into results values ('link javascript: ditolak', false);
exception when check_violation then
  insert into results values ('link javascript: ditolak', true);
end $$;
do $$ begin
  update public.activities set title = '{"id":"x","fr":"y"}' where source_key = 't3';
  insert into results values ('kunci bahasa asing ditolak', false);
exception when check_violation then
  insert into results values ('kunci bahasa asing ditolak', true);
end $$;
do $$ begin
  update public.facilities set icon = 'fa-solid fa-x" onclick="alert(1)';
  insert into public.facilities (slug, icon) values ('x', 'fa-solid fa-x" onmouseover="alert(1)');
  insert into results values ('ikon berbahaya ditolak', false);
exception when check_violation then
  insert into results values ('ikon berbahaya ditolak', true);
end $$;
reset role;

-- ===== 5. Owner =====
set role authenticated;
select pg_temp.as_user('{"email":"owner@ugm.ac.id","app_metadata":{"provider":"google"}}');
do $$ begin
  insert into public.admins (email) values ('baru@ugm.ac.id');
  insert into results values ('owner bisa menambah admin UGM', true);
exception when others then
  insert into results values ('owner bisa menambah admin UGM', false);
end $$;
do $$ begin
  insert into public.admins (email) values ('luar@gmail.com');
  insert into results values ('email non-UGM ditolak', false);
exception when check_violation then
  insert into results values ('email non-UGM ditolak', true);
end $$;
do $$ begin
  delete from public.admins where email = 'owner@ugm.ac.id';
  insert into results values ('owner terakhir tidak bisa dihapus', false);
exception when raise_exception then
  insert into results values ('owner terakhir tidak bisa dihapus', true);
end $$;
insert into results select 'audit log mencatat perubahan', (select count(*) from public.audit_log where actor = 'editor@mail.ugm.ac.id') >= 1;
reset role;

-- ===== 6. Hook pendaftaran =====
insert into results select 'hook menolak email tak terdaftar',
  public.hook_before_user_created('{"user":{"email":"siapa@gmail.com"}}') ? 'error';
insert into results select 'hook menerima admin terdaftar',
  not (public.hook_before_user_created('{"user":{"email":"Owner@ugm.ac.id"}}') ? 'error');

select case when ok then 'PASS' else 'FAIL' end as status, name from results;
select count(*) filter (where not ok) as fail_count, count(*) as total from results;
