-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Creates a public "site-images" storage bucket. Anyone can view images; only the admin can upload, replace or delete.
insert into storage.buckets (id, name, public) values ('site-images', 'site-images', true) on conflict (id) do nothing;
create policy "anyone views site images" on storage.objects for select using (bucket_id = 'site-images');
create policy "admin uploads site images" on storage.objects for insert with check (bucket_id = 'site-images' and auth.jwt()->>'email' = 'segun.ogunsunlade@gmail.com');
create policy "admin updates site images" on storage.objects for update using (bucket_id = 'site-images' and auth.jwt()->>'email' = 'segun.ogunsunlade@gmail.com');
create policy "admin deletes site images" on storage.objects for delete using (bucket_id = 'site-images' and auth.jwt()->>'email' = 'segun.ogunsunlade@gmail.com');
