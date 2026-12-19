-- Lale Turks: tabel voor voortgang. Plak dit in Supabase > SQL Editor en klik op Run.
create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  profile jsonb not null default '{}'::jsonb,
  srs jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

-- Iedereen ziet en wijzigt alleen zijn eigen voortgang.
create policy "eigen voortgang lezen" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "eigen voortgang toevoegen" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "eigen voortgang wijzigen" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Alleen ingelogde gebruikers krijgen via de app toegang tot deze tabel.
grant select, insert, update on public.progress to authenticated;
