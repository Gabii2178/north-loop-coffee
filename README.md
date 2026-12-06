# North Loop Coffee — Complete Coffee Shop System

A premium, multi-page coffee-shop website + online ordering system.
**Demo-ready out of the box** (no keys needed). Add real business info,
Stripe keys, and Supabase keys to go live — no code changes required.

Stack: **Next.js 14 (App Router) + TypeScript · Stripe Checkout · Supabase · GSAP + Lenis**

---

## Pages

| Route | What it is |
|---|---|
| `/` | Home — hero, most-loved, featured, story, testimonials, beans, visit |
| `/menu` | Full menu with category filters + search (Coffee / Cold / Food / Beans / Merch) |
| `/menu/[id]` | Product detail page (photo, rating, calories, qty, related items) |
| `/about` | Our story |
| `/visit` | Location, hours, directions, good-to-know |
| `/faq` | Help / FAQ |
| `/order/track` | Track an order by number (NL-xxxx) |
| `/order/success` | Payment confirmation (Stripe redirect) |
| `/admin` | Orders dashboard (stats + status controls, needs `ADMIN_KEY`) |

APIs: `POST /api/checkout` · `GET/PATCH /api/orders` · `POST /api/webhook/stripe`

## Features

- 16 premium products (drinks, food, beans, merch) with ratings, badges, calories
- Cart drawer (shared across all pages, persisted in `localStorage`)
- Pickup checkout (name/phone/email/time/notes), tax + total
- **Stripe Checkout** when configured; **demo pay-at-pickup mode** otherwise
- **Supabase** order storage when configured; **local `.data/orders.json`** fallback otherwise
- Admin dashboard with revenue stats + order status workflow (`pending → paid → ready → completed`)
- Order tracking for customers
- GSAP + ScrollTrigger + Lenis smooth-scroll animations
- Fully configurable business info via env vars (see below)

---

## Quick start (your machine)

```bash
cd coffee-shop-next
npm install
npm run dev
```

Open http://localhost:3000 · Admin: http://localhost:3000/admin (`ADMIN_KEY` from `.env.local`)

Production check:

```bash
npm run build
npm run start
```

---

## Going live for a customer (no code changes)

1. Copy `.env.example` → `.env.local` (local) or set env vars on your host (Vercel).
2. Fill in the customer's real values:
   - `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_BUSINESS_EMAIL/PHONE/ADDRESS*`
   - `NEXT_PUBLIC_SITE_URL` = their production URL
3. **Stripe:** create account → copy `STRIPE_SECRET_KEY` + publishable key + webhook secret.
   - Webhook URL: `https://YOUR-DOMAIN/api/webhook/stripe` · event: `checkout.session.completed`
4. **Supabase:** create project → run `supabase.sql` in SQL Editor → copy URL + service-role key.
5. Set a strong `ADMIN_KEY`.
6. Deploy (Vercel recommended — free tier works).

Config reference: `.env.example` · Schema: `supabase.sql`

> Demo mode: leave Stripe/Supabase blank. The site still works fully —
> checkout records orders locally and shows confirmations. Placeholder
> values (e.g. `YOUR_PROJECT.supabase.co`) are auto-detected and ignored.

---

## Images

Hosted Pexels photos (no manual downloads). To fetch/generate brand-matched
images on demand, see `../image_tool.py` in the workspace:
`get_site_images(want_images=True, site_type="coffee", brand=..., mode="pexels"|"flux")`.
Only call it when images are actually needed.

## Project notes

- `src/lib/products.ts` — catalog (edit prices/names here or via env-driven site config)
- `src/lib/site.ts` — business info from env vars
- `src/lib/cart.tsx` — cart state (context + localStorage)
- `src/lib/orders.ts` — Supabase-or-local order storage
- `src/app/api/checkout/route.ts` — Stripe-or-demo checkout

## Documentation

Full documentation: **[docs/DOCUMENTATION.md](docs/DOCUMENTATION.md)**
(features, env vars, Supabase/admin usage, security, deployment,
customization — and enabling Stripe later). Image verification:
[docs/IMAGE_AUDIT.md](docs/IMAGE_AUDIT.md).

**Status:** online payments intentionally **off** (demo pay-at-pickup mode);
Supabase is live in production with checkout saves + admin/tracking reads.
Live site: https://north-loop-coffee.vercel.app
