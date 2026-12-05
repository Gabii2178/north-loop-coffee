create table if not exists public.orders (
  id text primary key,
  created_at timestamptz not null default now(),
  status text not null,
  name text not null,
  phone text not null,
  pickup_time text not null,
  payment text not null,
  notes text,
  items jsonb not null,
  subtotal numeric not null,
  tax numeric not null,
  total numeric not null,
  stripe_session_id text
);
