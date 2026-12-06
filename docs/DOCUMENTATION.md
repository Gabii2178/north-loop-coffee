# North Loop Coffee — Full Documentation

Complete coffee-shop system: premium multi-page storefront + online ordering
(pickup), order tracking, and a hidden admin dashboard.

- **Live site:** https://north-loop-coffee.vercel.app
- **Source (public):** https://github.com/Gabii2178/north-loop-coffee
- **Payments status:** intentionally **OFF** (demo mode, pay at pickup).
  Stripe code is integrated and can be switched on later — see
  [Enabling payments](#enabling-payments-stripe-optional).

---

## 1. Features

| Area | Details |
|---|---|
| Pages | Home, Menu, Product detail (`/menu/[id]`), About, Visit, FAQ, Order Tracking, Order Success, Admin |
| Catalog | 16 products (coffee, cold drinks, food, beans, merch) with photos, ratings, badges, calories |
| Cart | Shared across pages, persisted in `localStorage`, quantity controls |
| Checkout | Pickup details (name/phone/email/time/notes), tax + total, demo confirmation with order number |
| Orders API | `POST /api/checkout`, `GET/PATCH /api/orders`, `POST /api/webhook/stripe` |
| Tracking | Customers track by order number (`NL-…`) at `/order/track` |
| Admin | Hidden at `/admin?key=…`; stats (orders, gross, paid revenue, awaiting) + status workflow `pending → paid → ready → completed` (`demo` = pay-at-pickup order) |
| Motion | GSAP + ScrollTrigger reveals, Lenis smooth scrolling |
| Images | Pexels photos, every product photo visually verified (see `IMAGE_AUDIT.md`) |

## 2. Tech stack

- **Next.js 14 (App Router) + TypeScript**
- **Supabase** (Postgres `orders` table) with local `.data/orders.json` fallback
- **Stripe Checkout** (integrated, currently disabled — demo mode)
- **GSAP + Lenis**, Vercel hosting (Git-linked auto-deploys from `main`)

## 3. Run locally

```bash
cd coffee-shop-next
npm install
copy .env.example .env.local   # Windows (then uncomment/set values as needed)
npm run dev
```

Open http://localhost:3000 · Admin: http://localhost:3000/admin (local key from `.env.local`)

Production check: `npm run build` then `npm run start`

## 4. Environment variables

| Variable | Required for | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Correct canonical/sitemap/Stripe redirects | Prod: `https://north-loop-coffee.vercel.app` |
| `NEXT_PUBLIC_SITE_NAME` / `TAGLINE` / `DESCRIPTION` | Branding | Buyer customization |
| `NEXT_PUBLIC_BUSINESS_*`, `NEXT_PUBLIC_HOURS_*`, social URLs | Footer/visit/contact info | Buyer customization |
| `NEXT_PUBLIC_TAX_RATE`, `NEXT_PUBLIC_PICKUP_MINUTES` | Checkout math | Defaults `0.08`, `12` |
| `NEXT_PUBLIC_HERO_IMAGE` | Homepage hero photo | Change to rebrand instantly |
| `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Saving orders to Supabase | Publishable key is safe (RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | Admin/tracking **reads** | ✅ Set in Vercel (encrypted). Local: paste in `.env.local` (see §6) |
| `ADMIN_KEY` | `/admin` access | ✅ Strong key set in Vercel; local default `change-me` |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` | Online payments | ❌ Not set — payments off by design |

Full annotated template: `.env.example`. **Never commit `.env.local`** (gitignored).

## 5. Supabase setup

- Project: `north-loop-coffee` (org Gabii2178), schema applied from `supabase.sql`
  (`orders` table + indexes, RLS enabled).
- **Security model:** insert-only policy for the publishable/anon key
  (`public insert orders`) — checkout can create orders but **cannot read**
  customer data. Reads use the service-role key server-side only.
  App inserts use `return=minimal` (no RETURNING), required under insert-only RLS.
- **Legacy keys** retire early 2027 (Supabase alert): later, create a
  `sb_secret_…` secret key (Settings → API Keys → New secret key) and replace
  `SUPABASE_SERVICE_ROLE_KEY` — the app accepts both formats, no code change.

## 6. Local service-role key (optional)

Production is already wired. For local admin reads against the same database:

1. Supabase dashboard → project `north-loop-coffee` → **Settings → API Keys →
   View legacy API keys** → `service_role` → Reveal → Copy
   (direct: https://supabase.com/dashboard/project/ernsjzrqtatfpjkfemls/settings/api-keys/legacy)
2. Paste into `.env.local`: uncomment `SUPABASE_SERVICE_ROLE_KEY=…`
3. Restart the dev server.

Without it locally, the app falls back to `.data/orders.json` files.

## 7. Admin usage

- URL: `/admin?key=<ADMIN_KEY>` — intentionally **not linked anywhere**;
  `/admin` without the key returns a plain 404 and is blocked in `robots.txt`.
- Middleware verifies the key and sets an httpOnly cookie (8h).
- Move orders through statuses as they progress: `pending → paid → ready → completed`.
  `demo` orders are pay-at-pickup orders placed while payments are off.

## 8. Enabling payments (Stripe, optional)

Code is complete; only configuration is missing:

1. Stripe Dashboard (Test mode first) → **Developers → API keys**: copy
   `pk_test_…` / `sk_test_…`.
2. **Developers → Webhooks → Add endpoint**:
   URL `https://north-loop-coffee.vercel.app/api/webhook/stripe`,
   event `checkout.session.completed` → copy signing secret `whsec_…`.
3. Vercel → Project → Settings → Environment Variables (Production):
   `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`
   (optional: `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`).
4. Redeploy, then test: checkout → “Pay online (Stripe)” → card
   `4242 4242 4242 4242` → success page + order marked `paid` via webhook.
5. Go live by swapping in live keys (`sk_live_…`) after Stripe account activation.

Until then: choosing “Pay online” safely falls back to a recorded demo order.

## 9. Security summary

- Headers: CSP, `X-Frame-Options: DENY`, `nosniff`, HSTS, referrer/permissions
  policies; `X-Powered-By` disabled (`next.config.mjs`).
- XSS defense: server-side sanitization of all checkout input
  (`src/lib/security.ts`: tag/control stripping, length caps, email/phone
  validation), React escaping, no `dangerouslySetInnerHTML`.
- Abuse: per-IP rate limits on checkout/orders APIs; timing-safe admin-key
  comparison; unguessable order IDs; prices always from server catalog
  (client-sent prices ignored, quantities clamped).
- Secrets: only in host env vars / gitignored `.env.local`; audited — no real
  keys in git history (`docs/IMAGE_AUDIT.md` covers image verification).

## 10. Customizing for a buyer

1. Set business env vars (§4) — name, contact, address, hours, tax, hero image.
2. Edit products/prices/photos in `src/lib/products.ts`.
3. Add the buyer’s Supabase URL/keys + a fresh `ADMIN_KEY`; run `supabase.sql`
   on their project if needed.
4. Deploy via Vercel (Git-linked) or any Node host (`npm run build`).

## 11. Deployment

Vercel project `north-loop-coffee` is Git-linked to this repo’s `main` branch:
**every push auto-deploys**. Env-var changes require a redeploy to take effect
(Deployments → ⋯ → Redeploy). Production domain:
`https://north-loop-coffee.vercel.app`.

## 12. Troubleshooting

| Symptom | Fix |
|---|---|
| Admin page 404 | Open it with `?key=<ADMIN_KEY>` (e.g. `/admin?key=…`) |
| Admin API 503 “requires SUPABASE_SERVICE_ROLE_KEY” | Add the key to that environment (Vercel or `.env.local`), redeploy/restart |
| Checkout says RLS insert error | Ensure the `public insert orders` policy exists and inserts use return=minimal |
| No payment redirect when choosing “Pay online” | Stripe keys not set yet — see §8 (demo fallback is expected) |
| Images slow on first scroll | Lazy-loaded via optimizer; they finish loading as you scroll |

## 13. Related project (same workspace, separate)

**Qwen Studio** — a private AI chat dashboard notebook (Ollama + Qwen3.8 27B
on Kaggle 2×T4), saved and passing on Kaggle:
https://www.kaggle.com/code/nchunggabriel/qwen-studio-2xt4-v5 (`SELF-TEST PASSED`).
It is **not** part of this repository.
