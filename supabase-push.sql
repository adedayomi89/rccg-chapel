-- Run once in Supabase: SQL Editor > New query > paste > Run.
create table if not exists push_subscriptions(
  id uuid primary key default gen_random_uuid(),
  endpoint text not null unique check (endpoint like 'https://%' and char_length(endpoint) <= 1000),
  p256dh text not null check (char_length(p256dh) <= 200),
  auth text not null check (char_length(auth) <= 100),
  platform text check (char_length(platform) <= 40),
  created_at timestamptz default now());
create table if not exists push_log(
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  title text, body text, sent int default 0, failed int default 0, removed int default 0);
alter table push_subscriptions enable row level security;
alter table push_log enable row level security;
-- Visitors may add their own device. Nobody but the admin can read the list.
create policy "anyone subscribes" on push_subscriptions for insert to anon, authenticated with check (true);
create policy "admin reads subscriptions" on push_subscriptions for select using (auth.jwt()->>'email' = 'segun.ogunsunlade@gmail.com');
create policy "admin reads push log" on push_log for select using (auth.jwt()->>'email' = 'segun.ogunsunlade@gmail.com');
