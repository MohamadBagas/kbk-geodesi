-- =====================================================================
-- KBK Geodesi — pembaruan 8 Des 2026
--   1. Batas sesi admin ditegakkan database:
--        * sesi yang sudah logout (dicabut) langsung tidak berlaku, walau token JWT-nya belum kedaluwarsa;
--        * sesi lebih tua dari admin_max_session() (bawaan 8 jam) ditolak.
--   2. Kegiatan (activities) bisa ditautkan ke portofolio asalnya (portfolio_id),
--      dipakai fitur "Sinkron dari portofolio" di panel admin.
-- Jalankan SETELAH 20261204000000_init.sql (SQL Editor → Run, atau `supabase db push`).
-- =====================================================================

-- Pastikan fungsi bisa membaca auth.sessions. Jika gagal, migrasi berhenti di sini
-- (lebih baik gagal jelas daripada semua admin terkunci).
do $$
begin
  if to_regclass('auth.sessions') is null then
    raise exception 'Tabel auth.sessions tidak ditemukan. Migrasi dibatalkan.';
  end if;
  if not has_table_privilege('auth.sessions', 'select') then
    raise exception 'Role % tidak bisa membaca auth.sessions. Jalankan migrasi sebagai postgres.', current_user;
  end if;
end
$$;

-- Batas umur sesi admin. Ubah angka di sini bila perlu (samakan dengan adminMaxSessionHours di assets/config.js).
create or replace function public.admin_max_session()
returns interval
language sql
immutable
set search_path = ''
as $$ select interval '8 hours' $$;

-- Sesi pemanggil masih hidup di server dan belum melewati batas umur.
create or replace function public.admin_session_ok()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from auth.sessions s
    where s.id = case
                   when (auth.jwt() ->> 'session_id') ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
                   then (auth.jwt() ->> 'session_id')::uuid
                 end
      and s.created_at > now() - public.admin_max_session()
      and (s.not_after is null or s.not_after > now())
  )
$$;

-- Admin = login Google + email di allowlist + sesi masih sah.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'provider', '') = 'google'
     and exists (
       select 1 from public.admins a
       where a.email = lower(coalesce(auth.jwt() ->> 'email', ''))
     )
     and public.admin_session_ok()
$$;

-- Status untuk panel admin (satu panggilan): 'owner' | 'admin' | 'session_expired' | 'denied' | 'anon'.
-- Hanya mengungkap status akun pemanggil sendiri.
create or replace function public.admin_status()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when auth.jwt() ->> 'email' is null then 'anon'
    when coalesce(auth.jwt() -> 'app_metadata' ->> 'provider', '') <> 'google'
      or not exists (select 1 from public.admins a where a.email = lower(auth.jwt() ->> 'email'))
      then 'denied'
    when not public.admin_session_ok() then 'session_expired'
    when public.is_owner() then 'owner'
    else 'admin'
  end
$$;

revoke execute on function public.admin_session_ok(), public.admin_status(), public.admin_max_session() from public;
grant execute on function public.admin_session_ok(), public.admin_status(), public.admin_max_session() to anon, authenticated;

-- ---------------------------------------------------------------------
-- Tautan kegiatan → portofolio
-- ---------------------------------------------------------------------
alter table public.activities
  add column if not exists portfolio_id uuid references public.portfolios (id) on delete set null;
create index if not exists activities_portfolio_idx on public.activities (portfolio_id);
