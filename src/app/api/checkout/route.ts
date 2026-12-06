import { NextResponse } from "next/server";
import Stripe from "stripe";
import { PRODUCT_MAP } from "@/lib/products";
import { createOrder, type OrderItem } from "@/lib/orders";
import { siteConfig } from "@/lib/site";
import { clientIp, rateLimit, validateCustomer } from "@/lib/security";

export async function POST(req: Request) {
  try {
    if (!rateLimit(`checkout:${clientIp(req)}`, 30, 60_000)) {
      return NextResponse.json({ ok: false, error: "Too many requests. Please wait a moment." }, { status: 429 });
    }
    const body = await req.json();
    const itemsIn = Array.isArray(body?.items) ? body.items : [];
    const customer = (body?.customer && typeof body.customer === "object") ? body.customer : {};
    const { name, phone, email, pickupTime: pickup, payment, notes, errors } = validateCustomer(customer);
    if (errors.length) return NextResponse.json({ ok: false, error: errors.join(" ") }, { status: 400 });
    if (itemsIn.length === 0) return NextResponse.json({ ok: false, error: "Cart is empty." }, { status: 400 });

    const items: OrderItem[] = [];
    for (const it of itemsIn) {
      const p = PRODUCT_MAP[String((it as { id?: unknown }).id)];
      const qty = Math.max(1, Math.min(20, Number((it as { qty?: unknown }).qty || 1)));
      if (!p || !p.available) continue;
      items.push({ id: p.id, name: p.name, price: p.price, qty, image: p.image });
    }
    if (items.length === 0) return NextResponse.json({ ok: false, error: "No valid items." }, { status: 400 });

    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const tax = +(subtotal * siteConfig.taxRate).toFixed(2);
    const total = +(subtotal + tax).toFixed(2);
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    const orderId = `NL-${Date.now().toString().slice(-6)}${rand}`;

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    const hasRealStripe = stripeKey && stripeKey.startsWith("sk_") && !stripeKey.includes("...");
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url;
    const wantsStripe = payment.toLowerCase().includes("online") || payment.toLowerCase().includes("stripe");

    if (hasRealStripe && wantsStripe) {
      const stripe = new Stripe(stripeKey);
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        success_url: `${siteUrl}/order/success?session_id={CHECKOUT_SESSION_ID}&order=${orderId}`,
        cancel_url: `${siteUrl}/menu?canceled=1`,
        customer_email: email || undefined,
        metadata: { orderId, name, phone, email: email || "", pickup, notes: notes.slice(0, 400) },
        line_items: [
          ...items.map((i) => ({
            quantity: i.qty,
            price_data: {
              currency: "usd",
              product_data: { name: i.name, images: i.image ? [i.image] : [] },
              unit_amount: Math.round(i.price * 100),
            },
          })),
          { quantity: 1, price_data: { currency: "usd", product_data: { name: `Sales tax (${Math.round(siteConfig.taxRate * 100)}%)` }, unit_amount: Math.round(tax * 100) } },
        ],
      });
      await createOrder({
        id: orderId, created_at: new Date().toISOString(), status: "pending",
        name, phone, email, pickup_time: pickup, payment: "Stripe (online)", notes,
        items, subtotal, tax, total, stripe_session_id: session.id,
      });
      return NextResponse.json({ ok: true, mode: "stripe", url: session.url, orderId, total });
    }

    await createOrder({
      id: orderId, created_at: new Date().toISOString(), status: "demo",
      name, phone, email, pickup_time: pickup, payment: "Pay at pickup (demo)", notes,
      items, subtotal, tax, total,
    });
    return NextResponse.json({ ok: true, mode: "demo", orderId, total, message: "Order recorded in demo mode." });
  } catch (e: unknown) {
    return NextResponse.json({ ok: false, error: e instanceof Error ? e.message : "Server error" }, { status: 500 });
  }
}
