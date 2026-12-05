import { NextResponse } from "next/server";
import Stripe from "stripe";
import { PRODUCT_MAP } from "@/lib/menu";
import { createOrder, type OrderItem } from "@/lib/orders";

const TAX_RATE = 0.08;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const itemsIn = Array.isArray(body?.items) ? body.items : [];
    const customer = body?.customer || {};
    const name = String(customer.name || "").trim();
    const phone = String(customer.phone || "").trim();
    const pickup = String(customer.pickup_time || "ASAP").trim();
    const payment = String(customer.payment || "Pay at pickup").trim();
    const notes = String(customer.notes || "").trim();

    if (!name || !phone) return NextResponse.json({ ok: false, error: "Name and phone are required." }, { status: 400 });
    if (itemsIn.length === 0) return NextResponse.json({ ok: false, error: "Cart is empty." }, { status: 400 });

    const items: OrderItem[] = [];
    for (const it of itemsIn) {
      const p = PRODUCT_MAP[String(it.id)];
      const qty = Math.max(1, Math.min(20, Number(it.qty || 1)));
      if (!p) continue;
      items.push({ id: p.id, name: p.name, price: p.price, qty, image: p.image });
    }
    if (items.length === 0) return NextResponse.json({ ok: false, error: "No valid items." }, { status: 400 });

    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const tax = +(subtotal * TAX_RATE).toFixed(2);
    const total = +(subtotal + tax).toFixed(2);
    const orderId = `NL-${Date.now().toString().slice(-8)}`;

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const wantsStripe = payment.toLowerCase().includes("online") || payment.toLowerCase().includes("stripe");

    // Real Stripe checkout when configured and requested
    if (stripeKey && wantsStripe) {
      const stripe = new Stripe(stripeKey);
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        success_url: `${siteUrl}/order/success?session_id={CHECKOUT_SESSION_ID}&order=${orderId}`,
        cancel_url: `${siteUrl}/?canceled=1#menu`,
        customer_email: undefined,
        metadata: { orderId, name, phone, pickup, notes },
        line_items: [
          ...items.map((i) => ({
            quantity: i.qty,
            price_data: {
              currency: "usd",
              product_data: { name: i.name, images: i.image ? [i.image] : [] },
              unit_amount: Math.round(i.price * 100),
            },
          })),
          {
            quantity: 1,
            price_data: {
              currency: "usd",
              product_data: { name: "Sales tax (8%)" },
              unit_amount: Math.round(tax * 100),
            },
          },
        ],
      });

      await createOrder({
        id: orderId,
        created_at: new Date().toISOString(),
        status: "pending",
        name, phone, pickup_time: pickup, payment: "Stripe (online)", notes,
        items, subtotal, tax, total,
        stripe_session_id: session.id,
      });

      return NextResponse.json({ ok: true, mode: "stripe", url: session.url, orderId, total });
    }

    // Demo/local mode (no real charge) - still records the order
    await createOrder({
      id: orderId,
      created_at: new Date().toISOString(),
      status: "demo",
      name, phone, pickup_time: pickup, payment: "Pay at pickup (demo)", notes,
      items, subtotal, tax, total,
    });

    return NextResponse.json({ ok: true, mode: "demo", orderId, total, message: "Order recorded in demo mode." });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Server error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
