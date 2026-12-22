-- Rubra Studios — run this once in Supabase → SQL Editor
-- Then copy Project URL + anon key into .env (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY).
-- Admin login is /admin with email rubra.001@gmail.com — password set in src/lib/supabase.js (ADMIN_PASSWORD).

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  service text,
  category text,
  subcategory text,
  other_text text,
  name text not null,
  email text,
  mobile text,
  address text,
  message text,
  context text,
  job_id text,
  job_title text,
  skills text,
  experience text,
  resume_link text,
  status text not null default 'new',
  note text,
  ua text,
  screen text,
  tz text,
  lang text,
  sid text
);

create table if not exists public.works (
  id text primary key,
  title text not null,
  category text,
  description text,
  image text,
  link text,
  external boolean,
  tags text[],
  year text,
  created_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id text primary key,
  title text not null,
  location text,
  job_type text,
  comp_type text,
  comp_details text,
  description text,
  requirements text,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id bigint generated always as identity primary key,
  type text,
  name text,
  meta jsonb,
  path text,
  sid text,
  referrer text,
  ua text,
  lang text,
  screen text,
  tz text,
  mobile boolean,
  host text,
  ts bigint
);

alter table public.events add column if not exists host text;

alter table public.leads add column if not exists job_id text;
alter table public.leads add column if not exists job_title text;
alter table public.leads add column if not exists skills text;
alter table public.leads add column if not exists experience text;
alter table public.leads add column if not exists resume_link text;
alter table public.leads add column if not exists status text not null default 'new';
alter table public.leads add column if not exists note text;

alter table public.leads enable row level security;
alter table public.works enable row level security;
alter table public.jobs enable row level security;
alter table public.events enable row level security;

-- Permissive policies so the anon key works out of the box.
-- Tighten later: keep anon INSERT-only on leads/events and route admin reads
-- through an Edge Function with the service role key.

create policy "anon insert leads" on public.leads for insert to anon with check (true);
create policy "anon read leads" on public.leads for select to anon using (true);
create policy "anon update leads" on public.leads for update to anon using (true) with check (true);
create policy "anon delete leads" on public.leads for delete to anon using (true);
create policy "anon insert works" on public.works for insert to anon with check (true);
create policy "anon read works" on public.works for select to anon using (true);
create policy "anon update works" on public.works for update to anon using (true) with check (true);
create policy "anon delete works" on public.works for delete to anon using (true);
create policy "anon insert jobs" on public.jobs for insert to anon with check (true);
create policy "anon read jobs" on public.jobs for select to anon using (true);
create policy "anon update jobs" on public.jobs for update to anon using (true) with check (true);
create policy "anon delete jobs" on public.jobs for delete to anon using (true);
create policy "anon insert events" on public.events for insert to anon with check (true);
create policy "anon read events" on public.events for select to anon using (true);

-- Realtime: lets the admin panel receive live inserts/updates instantly.
-- Run this once (safe to re-run is NOT guaranteed — if it errors with "already member", that's fine).
alter publication supabase_realtime add table public.events;
alter publication supabase_realtime add table public.leads;
alter publication supabase_realtime add table public.works;
alter publication supabase_realtime add table public.jobs;
