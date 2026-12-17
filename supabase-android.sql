-- Run once in Supabase: SQL Editor > New query > paste > Run.
create table if not exists device_tokens(
  id uuid primary key default gen_random_uuid(),
  token text not null unique check (char_length(token) <= 600),
  platform text default 'android' check (char_length(platform) <= 20),
  created_at timestamptz default now());
alter table device_tokens enable row level security;
-- The app may register its own phone. Only the admin can read the list.
create policy "app registers device" on device_tokens for insert to anon, authenticated with check (true);
create policy "admin reads devices" on device_tokens for select using (auth.jwt()->>'email' = 'segun.ogunsunlade@gmail.com');
