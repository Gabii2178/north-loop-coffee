-- North Loop Coffee — Supabase schema
-- Already applied to project `north-loop-coffee` via MCP migration `create_orders_table`.
-- Keep this file in sync for future customers / fresh projects.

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

create index if not exists idx_orders_created_at on public.orders (created_at desc);
create index if not exists idx_orders_status on public.orders (status);
create index if not exists idx_orders_stripe on public.orders (stripe_session_id);

-- Row Level Security on. Server uses SUPABASE_SERVICE_ROLE_KEY (bypasses RLS) for reads.
alter table public.orders enable row level security;

-- Interim policy (applied): allow INSERT orders only (to public, covering the
-- publishable/anon key), so checkout works before the service-role key is added.
-- No SELECT/UPDATE policy, so customer data is never publicly readable.
-- NOTE: app inserts use return=minimal (no RETURNING) — requesting the row back
-- would require a SELECT policy and fail under insert-only RLS.
create policy "public insert orders" on public.orders for insert to public with check (true);

-- After adding SUPABASE_SERVICE_ROLE_KEY to your env, you may DROP the policy above
-- for a tighter posture (service-role inserts bypass RLS anyway):
-- drop policy if exists "public insert orders" on public.orders;
