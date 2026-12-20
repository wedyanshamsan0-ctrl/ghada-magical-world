-- Run only in Ghada's own Supabase project. This is the initial setup.
begin;
create table if not exists public.ghada_letters (
  id uuid primary key default gen_random_uuid(),
  sender text not null check (char_length(btrim(sender)) between 1 and 80),
  message text not null check (char_length(btrim(message)) between 1 and 2000),
  created_at timestamptz not null default now()
);
alter table public.ghada_letters enable row level security;
revoke all on public.ghada_letters from public, anon, authenticated;
grant usage on schema public to anon, authenticated;
grant insert (sender, message) on public.ghada_letters to anon, authenticated;
grant select on public.ghada_letters to authenticated;
create policy "Allow sending Ghada letters"
  on public.ghada_letters
  for insert to anon, authenticated
  with check (true);
-- No read policy here: after creating your users, add a SELECT policy
-- restricting auth.uid() to the approved account IDs only.
commit;
