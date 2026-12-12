-- Run this ONCE in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run.
-- Creates the tables, Row Level Security policies, the upload bucket and the analytics report function.

create table if not exists public.admins (user_id uuid primary key references auth.users(id) on delete cascade);

create or replace function public.is_admin() returns boolean
language sql security definer stable set search_path = public as
$$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

-- Site content (services, projects, posts, faqs, packages, testimonials, settings) as JSON, edited from /admin
create table if not exists public.content (
  key text primary key check (key in ('services','projects','posts','faqs','packages','testimonials','settings')),
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- Contact form submissions
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) between 5 and 200),
  whatsapp text check (char_length(whatsapp) <= 40),
  company text check (char_length(company) <= 160),
  project_type text check (char_length(project_type) <= 100),
  budget text check (char_length(budget) <= 100),
  deadline text check (char_length(deadline) <= 40),
  message text not null check (char_length(message) between 10 and 5000),
  reference_links text check (char_length(reference_links) <= 1000),
  status text not null default 'new' check (status in ('new','read','replied','archived')),
  admin_notes text check (char_length(admin_notes) <= 5000)
);

-- First-party analytics events (no IP addresses stored)
create table if not exists public.visits (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  visitor_id text not null check (char_length(visitor_id) <= 64),
  session_id text check (char_length(session_id) <= 64),
  event text not null check (char_length(event) between 1 and 60),
  path text check (char_length(path) <= 200),
  referrer text check (char_length(referrer) <= 300),
  device text check (char_length(device) <= 20),
  lang text check (char_length(lang) <= 20),
  tz text check (char_length(tz) <= 60),
  meta jsonb check (meta is null or pg_column_size(meta) <= 1000)
);
create index if not exists visits_created_idx on public.visits (created_at desc);

alter table public.admins   enable row level security;
alter table public.content  enable row level security;
alter table public.messages enable row level security;
alter table public.visits   enable row level security;

drop policy if exists "admin reads own row" on public.admins;
create policy "admin reads own row" on public.admins for select to authenticated using (user_id = auth.uid());

drop policy if exists "anyone reads content" on public.content;
create policy "anyone reads content" on public.content for select to anon, authenticated using (true);
drop policy if exists "admin writes content" on public.content;
create policy "admin writes content" on public.content for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "anyone sends message" on public.messages;
create policy "anyone sends message" on public.messages for insert to anon, authenticated with check (status = 'new' and admin_notes is null);
drop policy if exists "admin manages messages" on public.messages;
create policy "admin manages messages" on public.messages for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "anyone logs visit" on public.visits;
create policy "anyone logs visit" on public.visits for insert to anon, authenticated with check (true);
drop policy if exists "admin reads visits" on public.visits;
create policy "admin reads visits" on public.visits for select to authenticated using (public.is_admin());
drop policy if exists "admin deletes visits" on public.visits;
create policy "admin deletes visits" on public.visits for delete to authenticated using (public.is_admin());

-- Uploads bucket (public read, admin-only write, 5 MB, images and PDF)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('uploads', 'uploads', true, 5242880, array['image/png','image/jpeg','image/webp','image/gif','image/svg+xml','application/pdf'])
on conflict (id) do update set public = true, file_size_limit = 5242880;

drop policy if exists "public reads uploads" on storage.objects;
create policy "public reads uploads" on storage.objects for select to anon, authenticated using (bucket_id = 'uploads');
drop policy if exists "admin writes uploads" on storage.objects;
create policy "admin writes uploads" on storage.objects for insert to authenticated with check (bucket_id = 'uploads' and public.is_admin());
drop policy if exists "admin updates uploads" on storage.objects;
create policy "admin updates uploads" on storage.objects for update to authenticated using (bucket_id = 'uploads' and public.is_admin());
drop policy if exists "admin deletes uploads" on storage.objects;
create policy "admin deletes uploads" on storage.objects for delete to authenticated using (bucket_id = 'uploads' and public.is_admin());

-- Dashboard report (admins only)
create or replace function public.admin_stats(days int default 30) returns jsonb
language plpgsql security definer set search_path = public as $$
declare since timestamptz := now() - make_interval(days => greatest(1, least(days, 365))); r jsonb;
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  select jsonb_build_object(
    'pageviews', (select count(*) from visits where event = 'pageview' and created_at >= since),
    'visitors',  (select count(distinct visitor_id) from visits where created_at >= since),
    'sessions',  (select count(distinct session_id) from visits where created_at >= since),
    'today',     (select count(distinct visitor_id) from visits where created_at >= date_trunc('day', now())),
    'online',    (select count(distinct visitor_id) from visits where created_at >= now() - interval '5 minutes'),
    'daily',     (select coalesce(jsonb_agg(to_jsonb(x) order by x.day), '[]') from (select created_at::date as day, count(*) filter (where event = 'pageview') as views, count(distinct visitor_id) as visitors from visits where created_at >= since group by 1) x),
    'pages',     (select coalesce(jsonb_agg(to_jsonb(x)), '[]') from (select path as name, count(*) as n from visits where event = 'pageview' and created_at >= since group by 1 order by 2 desc limit 12) x),
    'events',    (select coalesce(jsonb_agg(to_jsonb(x)), '[]') from (select event as name, count(*) as n from visits where event <> 'pageview' and created_at >= since group by 1 order by 2 desc limit 15) x),
    'referrers', (select coalesce(jsonb_agg(to_jsonb(x)), '[]') from (select referrer as name, count(*) as n from visits where referrer is not null and created_at >= since group by 1 order by 2 desc limit 10) x),
    'devices',   (select coalesce(jsonb_agg(to_jsonb(x)), '[]') from (select device as name, count(distinct visitor_id) as n from visits where device is not null and created_at >= since group by 1 order by 2 desc) x),
    'timezones', (select coalesce(jsonb_agg(to_jsonb(x)), '[]') from (select tz as name, count(distinct visitor_id) as n from visits where tz is not null and created_at >= since group by 1 order by 2 desc limit 10) x),
    'languages', (select coalesce(jsonb_agg(to_jsonb(x)), '[]') from (select lang as name, count(distinct visitor_id) as n from visits where lang is not null and created_at >= since group by 1 order by 2 desc limit 8) x),
    'new_messages', (select count(*) from messages where status = 'new')
  ) into r;
  return r;
end $$;
revoke all on function public.admin_stats(int) from public, anon;
grant execute on function public.admin_stats(int) to authenticated;

-- AFTER creating your admin user (Authentication -> Users -> Add user), run this with YOUR email:
-- insert into public.admins (user_id) select id from auth.users where email = 'tamimrahman852@gmail.com';
