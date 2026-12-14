-- Run once in Supabase: SQL Editor > New query. Replace segun.ogunsunlade@gmail.com (twice below, plus requests policies) with your admin email, in lowercase.
create table if not exists content(path text primary key, value text not null, updated_at timestamptz default now());
create table if not exists requests(id uuid primary key default gen_random_uuid(), created_at timestamptz default now(), type text, name text not null, phone text not null, email text, contact text, message text, handled boolean default false);
alter table content enable row level security;
alter table requests enable row level security;
create policy "anyone reads content" on content for select using (true);
create policy "admin writes content" on content for all using (auth.jwt()->>'email'='segun.ogunsunlade@gmail.com') with check (auth.jwt()->>'email'='segun.ogunsunlade@gmail.com');
create policy "anyone submits request" on requests for insert to anon, authenticated with check (char_length(name)<=200 and char_length(phone)<=40 and char_length(coalesce(message,''))<=2000);
create policy "admin reads requests" on requests for select using (auth.jwt()->>'email'='segun.ogunsunlade@gmail.com');
create policy "admin updates requests" on requests for update using (auth.jwt()->>'email'='segun.ogunsunlade@gmail.com') with check (auth.jwt()->>'email'='segun.ogunsunlade@gmail.com');
create policy "admin deletes requests" on requests for delete using (auth.jwt()->>'email'='segun.ogunsunlade@gmail.com');
