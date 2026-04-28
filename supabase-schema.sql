-- Run this in your Supabase SQL editor

create table if not exists leads (
  id          uuid default gen_random_uuid() primary key,
  name        text not null,
  email       text not null,
  phone       text,
  address     text,
  service     text,
  property_type text,
  message     text,
  created_at  timestamp with time zone default now()
);

-- Enable Row Level Security (recommended)
alter table leads enable row level security;

-- Allow inserts from anonymous users (for the public quote form)
create policy "allow_insert" on leads for insert to anon with check (true);

-- Only authenticated users (service role) can read leads
-- The admin page reads via the API route which uses the anon key,
-- so you may want to allow anon reads and rely on the ADMIN_PASSWORD env var instead.
create policy "allow_read_anon" on leads for select to anon using (true);
