"use client";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { PRODUCT_MAP, money } from "@/lib/products";
import { siteConfig } from "@/lib/site";

export default function CartDrawer() {
  const { lines, count, subtotal, tax, total, setQty, remove, clear, open, setOpen } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [result, setResult] = useState<{ orderId?: string; mode?: string; total?: number } | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", pickup: "ASAP (about 10-15 min)", payment: "Pay at pickup", notes: "" });

  async function placeOrder() {
    setErr("");
    if (!form.name.trim() || !form.phone.trim()) { setErr("Please add your name and phone number."); return; }
    if (count === 0) { setErr("Your cart is empty."); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim(), pickup_time: form.pickup, payment: form.payment, notes: form.notes.trim() },
          items: lines.map(l => ({ id: l.id, qty: l.qty })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Checkout failed");
      if (data.mode === "stripe" && data.url) { window.location.href = data.url; return; }
      setResult(data);
      clear();
      try { localStorage.removeItem("nlc_cart"); localStorage.removeItem("nlc_cart_v2"); } catch {}
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Something went wrong.");
    } finally { setLoading(false); }
  }

  return (
    <>
      <div className={`overlay ${open || checkoutOpen ? "open" : ""}`} onClick={() => { setOpen(false); setCheckoutOpen(false); }} />
      <aside className={`drawer ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="drawer-head">
          <h3>Your order</h3>
          <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close cart">&times;</button>
        </div>
        <div className="drawer-body">
          {lines.length === 0 ? (
            <div className="cart-empty">
              <div className="big">&#9749;</div>
              <p>Your cart is empty.<br />Pick something delicious.</p>
              <a className="btn btn-ghost btn-sm" href="/menu" onClick={() => setOpen(false)}>Browse the menu</a>
            </div>
          ) : lines.map(l => {
            const p = PRODUCT_MAP[l.id]; if (!p) return null;
            return (
              <div className="cart-item" key={l.id}>
                <Image src={p.image} alt={p.name} width={72} height={72} />
                <div>
                  <h4>{p.name}</h4>
                  <div className="meta">{money(p.price)} · {p.calories ? `${p.calories} cal` : ""}</div>
                  <div className="qty">
                    <button type="button" aria-label="Decrease" onClick={() => setQty(l.id, l.qty - 1)}>-</button>
                    <span>{l.qty}</span>
                    <button type="button" aria-label="Increase" onClick={() => setQty(l.id, l.qty + 1)}>+</button>
                    <button type="button" onClick={() => remove(l.id)} style={{ marginLeft: 8, background: "none", border: "none", color: "#b24a3c", cursor: "pointer", fontSize: 13 }}>Remove</button>
                  </div>
                </div>
                <div className="line-total">{money(p.price * l.qty)}</div>
              </div>
            );
          })}
        </div>
        <div className="drawer-foot">
          <div className="totals">
            <div className="row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="row"><span>Tax ({Math.round(siteConfig.taxRate * 100)}%)</span><span>{money(tax)}</span></div>
            <div className="row total"><span>Total</span><span>{money(total)}</span></div>
          </div>
          <button type="button" className="checkout-btn" disabled={count === 0} onClick={() => { setOpen(false); setCheckoutOpen(true); setResult(null); setErr(""); }}>
            Checkout for pickup
          </button>
          <div className="fine">Secure Stripe checkout when configured · demo mode otherwise</div>
        </div>
      </aside>

      <div className={`modal ${checkoutOpen ? "open" : ""}`} aria-hidden={!checkoutOpen}>
        <div className="modal-backdrop" onClick={() => setCheckoutOpen(false)} />
        <div className="modal-panel">
          <div className="modal-head">
            <div><h3>Pickup details</h3><p>We&rsquo;ll have your order ready at the counter.</p></div>
            <button type="button" className="icon-btn" onClick={() => setCheckoutOpen(false)} aria-label="Close">&times;</button>
          </div>
          {!result ? (
            <>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="field"><label htmlFor="co-name">Full name *</label><input id="co-name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></div>
                  <div className="field"><label htmlFor="co-phone">Phone *</label><input id="co-phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="(612) 555-0000" /></div>
                  <div className="field"><label htmlFor="co-email">Email</label><input id="co-email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" /></div>
                  <div className="field"><label htmlFor="co-pickup">Pickup time *</label>
                    <select id="co-pickup" value={form.pickup} onChange={e => setForm({ ...form, pickup: e.target.value })}>
                      <option>ASAP (about 10-15 min)</option><option>In 20 minutes</option><option>In 30 minutes</option><option>In 45 minutes</option><option>In 1 hour</option>
                    </select>
                  </div>
                  <div className="field full"><label htmlFor="co-pay">Payment</label>
                    <select id="co-pay" value={form.payment} onChange={e => setForm({ ...form, payment: e.target.value })}>
                      <option>Pay at pickup</option><option>Pay online (Stripe)</option>
                    </select>
                  </div>
                  <div className="field full"><label htmlFor="co-notes">Order notes (optional)</label><textarea id="co-notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Allergies, extra shot, oat milk..." /></div>
                </div>
                <div className="pickup-box"><strong>Pickup:</strong> {siteConfig.name}, {siteConfig.addressLine1}, {siteConfig.addressLine2} · Ready in ~{siteConfig.pickupMinutes} min · Tax included in total</div>
                {err && <div className="form-err">{err}</div>}
              </div>
              <div className="modal-foot">
                <div className="order-summary-mini">Order total<br /><strong>{money(total)}</strong></div>
                <button type="button" className="place-btn" onClick={placeOrder} disabled={loading}>{loading ? "Placing order..." : "Place pickup order"}</button>
              </div>
            </>
          ) : (
            <div className="success">
              <div className="check">✓</div>
              <h3>Order received!</h3>
              <p>Thanks, {form.name.split(" ")[0] || "friend"}. We&rsquo;re getting it ready for pickup.</p>
              <div className="order-id">Order {result.orderId}</div>
              <p style={{ fontSize: 14 }}>Pickup: {form.pickup} · {money(result.total ?? total)} · {result.mode === "demo" ? "Demo checkout (no charge)" : "Paid online"}<br />Track it anytime at <a href="/order/track">Order Tracking</a>.</p>
              <button type="button" className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setCheckoutOpen(false)}>Back to menu</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
