-- Run once in Supabase: SQL Editor > New query > paste > Run.
create table if not exists members(id uuid primary key default gen_random_uuid(), fellowship text not null, name text not null check (char_length(name)<=120), created_at timestamptz default now());
create table if not exists attendance(member_id uuid not null references members(id) on delete cascade, year int not null, month int not null check (month between 1 and 12), primary key(member_id,year,month));
create table if not exists dues(member_id uuid not null references members(id) on delete cascade, year int not null, month int not null check (month between 1 and 12), amount numeric default 0, paid_on date default current_date, primary key(member_id,year,month));
alter table members enable row level security;
alter table attendance enable row level security;
alter table dues enable row level security;
create policy "anyone reads members" on members for select using (true);
create policy "admin manages members" on members for all using (auth.jwt()->>'email'='segun.ogunsunlade@gmail.com') with check (auth.jwt()->>'email'='segun.ogunsunlade@gmail.com');
create policy "anyone reads attendance" on attendance for select using (true);
create policy "admin manages attendance" on attendance for all using (auth.jwt()->>'email'='segun.ogunsunlade@gmail.com') with check (auth.jwt()->>'email'='segun.ogunsunlade@gmail.com');
-- Dues are PRIVATE: only the admin can read or write them (no public select policy).
create policy "admin manages dues" on dues for all using (auth.jwt()->>'email'='segun.ogunsunlade@gmail.com') with check (auth.jwt()->>'email'='segun.ogunsunlade@gmail.com');
