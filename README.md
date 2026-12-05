# North Loop Coffee — Complete Coffee Shop System

A polished, animated coffee-shop website + online ordering system built with the proposed stack:

- **Next.js 14 (App Router) + TypeScript**
- **Stripe Checkout** for real online payments (optional)
- **Supabase** for order storage (optional)
- **GSAP + Lenis** for motion/smooth scroll
- Brand-matched UI (North Loop Coffee) with on-demand image workflow (`../image_tool.py`)

## Features
- Premium animated storefront (hero, menu, featured, story, testimonials, visit)
- Menu catalog with category filters
- Cart (add/remove/qty), tax + total calculation
- Pickup checkout form (name/phone/pickup time/notes)
- **Stripe Checkout** when `STRIPE_SECRET_KEY` is set and “Pay online (Stripe)” is selected
- **Demo mode** when Stripe is not configured (no real charge) — still records orders
- Order storage:
  - **Supabase** (`orders` table) when Supabase env vars are set
  - **Local file fallback** `.data/orders.json` when not set
- Admin order view: `/admin` (protected by `ADMIN_KEY`)
- Success page: `/order/success`

## Setup
```bash
cd coffee-shop-next
npm install
cp .env.example .env.local   # then fill values (or keep defaults for demo mode)
npm run dev
```
Open http://localhost:3000

## Environment
See `.env.example`.

- **Demo (no keys):** checkout records orders locally to `.data/orders.json`.
- **Stripe:** set `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_SITE_URL`. Choose “Pay online (Stripe)” at checkout.
- **Supabase:** set `NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` and create the table:

```sql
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
```

## Admin
- Go to `/admin`
- Enter `ADMIN_KEY` (from env) to load orders.

## Images (no manual downloading)
The site uses hosted Pexels images. For generating/fetching brand-matched images on demand, use the repo tool:
`../image_tool.py` -> `get_site_images(want_images=True, site_type="coffee", brand=..., mode="pexels"|"flux")`.
Only call it when images are needed.
