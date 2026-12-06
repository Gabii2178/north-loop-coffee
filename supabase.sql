-- North Loop Coffee — Supabase schema
-- Run this in Supabase → SQL Editor (once) to create the tables.

-- Orders (customer pickup orders)
create table if not exists public.orders (
  id text primary key,
  created_at timestamptz not null default now(),
  status text not null check (status in ('pending','paid','ready','completed','demo')),
  name text not null,
  phone text not null,
  pickup_time text not null,
  payment text not null,
  notes text,
  items jsonb not null,
  subtotal numeric not null,
  tax numeric not null,
  total numeric not null,
  stripe_session_id text,
  email text
);

-- Helpful indexes
create index if not exists idx_orders_created_at on public.orders (created_at desc);
create index if not exists idx_orders_status on public.orders (status);
create index if not exists idx_orders_stripe on public.orders (stripe_session_id);

-- Row Level Security: enable and allow server (service_role) access.
-- The app uses SUPABASE_SERVICE_ROLE_KEY server-side, which bypasses RLS.
-- Keep anon access disabled by default for privacy.
alter table public.orders enable row level security;

-- (Optional) allow anon to insert only — uncomment if you want direct client inserts:
-- create policy "anon insert orders" on public.orders for insert to anon with check (true);
-- create policy "anon select own" on public.orders for select to anon using (true);
