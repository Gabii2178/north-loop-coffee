"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { PRODUCTS, money, type Product } from "@/lib/menu";

type Cart = Record<string, number>;
type OrderResult = { ok: boolean; mode: "stripe" | "demo"; url?: string; orderId?: string; total?: number; message?: string };

const TAX_RATE = 0.08;

function loadCart(): Cart {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem("nlc_cart") || "{}"); } catch { return {}; }
}

export default function Storefront() {
  const [filter, setFilter] = useState<"all" | "coffee" | "cold" | "food">("all");
  const [cart, setCart] = useState<Cart>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [result, setResult] = useState<OrderResult | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", pickup: "ASAP (about 10–15 min)", payment: "Pay at pickup", notes: "" });

  useEffect(() => { setCart(loadCart()); }, []);
  useEffect(() => { localStorage.setItem("nlc_cart", JSON.stringify(cart)); }, [cart]);

  useEffect(() => {
    // Smooth scroll / animations (loaded client-side)
    let ctx: { revert?: () => void } | undefined;
    let lenis: { raf: (t: number) => void; destroy?: () => void; on?: (event: string, cb: () => void) => void; scrollTo: (target: Element, opts?: { offset?: number }) => void } | undefined;
    let rafId = 0;
    (async () => {
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      const LenisMod = await import("lenis");
      const gsap = gsapMod.gsap || gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger || stMod.default;
      const Lenis = (LenisMod as unknown as { default?: new (opts: object) => NonNullable<typeof lenis> }).default || (LenisMod as unknown as new (opts: object) => NonNullable<typeof lenis>);
      gsap.registerPlugin(ScrollTrigger);
      lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      const raf = (time: number) => { lenis?.raf(time); rafId = requestAnimationFrame(raf); };
      rafId = requestAnimationFrame(raf);
      lenis?.on?.("scroll", ScrollTrigger.update);

      ctx = gsap.context(() => {
        gsap.from(".hero-anim", { y: 34, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.15 });
        gsap.from(".hero-anim-img", { y: 30, opacity: 0, duration: 1.1, ease: "power3.out", delay: 0.25 });
        gsap.to(".hero-media img", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
          gsap.fromTo(el, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%" } });
        });
        gsap.utils.toArray<HTMLElement>(".reveal-img").forEach((el) => {
          gsap.fromTo(el, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%" } });
        });
      });

      const onScroll = () => document.getElementById("nav")?.classList.toggle("scrolled", window.scrollY > 20);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      // anchor smooth scroll
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
        a.addEventListener("click", (e) => {
          const id = a.getAttribute("href");
          if (!id || id === "#") return;
          const el = document.querySelector(id);
          if (el) { e.preventDefault(); lenis?.scrollTo(el, { offset: -90 }); }
        });
      });
    })().catch(() => {/* animations are progressive enhancement */});
    return () => { cancelAnimationFrame(rafId); ctx?.revert?.(); lenis?.destroy?.(); };
  }, []);

  const items = useMemo(() => filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter), [filter]);
  const count = useMemo(() => Object.values(cart).reduce((a, b) => a + b, 0), [cart]);
  const subtotal = useMemo(() => Object.entries(cart).reduce((s, [id, q]) => s + ((PRODUCTS.find(p=>p.id===id)?.price || 0) * q), 0), [cart]);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  function showToast(msg: string) { setToast(msg); window.setTimeout(() => setToast(""), 1800); }
  function add(id: string) {
    const p = PRODUCTS.find((x) => x.id === id); if (!p) return;
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
    setCartOpen(true);
    showToast(`${p.name} added to your order`);
  }
  function qty(id: string, d: number) {
    setCart((c) => {
      const n = (c[id] || 0) + d;
      const next = { ...c };
      if (n <= 0) delete next[id]; else next[id] = n;
      return next;
    });
  }

  async function placeOrder() {
    setErr("");
    if (!form.name.trim() || !form.phone.trim()) { setErr("Please add your name and phone number so we can hold your order."); return; }
    if (count === 0) { setErr("Your cart is empty."); return; }
    setLoading(true);
    try {
      const payload = {
        customer: { name: form.name.trim(), phone: form.phone.trim(), pickup_time: form.pickup, payment: form.payment, notes: form.notes.trim() },
        items: Object.entries(cart).map(([id, q]) => ({ id, qty: q })),
      };
      const res = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = (await res.json()) as OrderResult & { error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Checkout failed");
      if (data.mode === "stripe" && data.url) {
        window.location.href = data.url;
        return;
      }
      // demo mode: show confirmation locally
      setResult(data);
      setCart({});
      localStorage.removeItem("nlc_cart");
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const cartLines = Object.entries(cart).map(([id, q]) => ({ product: PRODUCTS.find((p) => p.id === id) as Product, q })).filter(x => x.product);

  return (
    <>
      <div className="glow" aria-hidden="true" />
      <nav className="nav" id="nav">
        <div className="nav-inner">
          <a className="brand" href="#top"><span className="brand-mark"></span>North Loop Coffee</a>
          <div className="nav-links">
            <a className="link-hide" href="#menu">Menu</a>
            <a className="link-hide" href="#featured">Featured</a>
            <a className="link-hide" href="#story">Our story</a>
            <a className="link-hide" href="#visit">Visit</a>
            <button className="cart-btn" onClick={() => setCartOpen(true)} aria-label="Open cart">
              <span className="label-txt">Cart</span><span className="cart-count">{count}</span>
            </button>
          </div>
        </div>
      </nav>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <div className="eyebrow hero-anim">Minneapolis · Est. 2026</div>
              <h1 className="hero-anim">Coffee worth slowing down for.</h1>
              <p className="lead hero-anim">Small-batch roasts, warm light, and a table that’s yours for as long as you need it. Order ahead for pickup — we’ll have it ready.</p>
              <div className="hero-actions hero-anim">
                <a className="btn btn-primary" href="#menu">Order online</a>
                <a className="btn btn-ghost" href="#visit">Find the shop</a>
              </div>
              <div className="trust hero-anim">
                <div><strong>Small-batch</strong>Roasted with care</div>
                <div><strong>Order ahead</strong>Ready when you are</div>
                <div><strong>Baked fresh</strong>Every morning</div>
              </div>
            </div>
            <div className="hero-media hero-anim-img">
              <Image src="https://images.pexels.com/photos/2159074/pexels-photo-2159074.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Warm coffee shop interior" fill priority sizes="(max-width: 980px) 100vw, 50vw" />
              <div className="float-note">Pickup in ~10 min</div>
              <div className="hero-badge"><strong>Open daily</strong>7:00 AM – 6:00 PM</div>
            </div>
          </div>
        </section>

        <section className="menu" id="menu">
          <div className="wrap">
            <div className="section-head">
              <div><div className="label">Order online</div><h2 className="reveal">Made by hand,<br />ready when you are.</h2></div>
              <p className="reveal">Pick your favorites, add them to your cart, and we’ll have your order ready for pickup.</p>
            </div>
            <div className="filters reveal">
              {(["all","coffee","cold","food"] as const).map((f) => (
                <button key={f} className={`filter ${filter===f?"active":""}`} onClick={() => setFilter(f)}>{f==="all"?"All":f==="cold"?"Cold drinks":f[0].toUpperCase()+f.slice(1)}</button>
              ))}
            </div>
            <div className="menu-grid">
              {items.map((p) => (
                <article className="card" key={p.id}>
                  <div className="card-media">
                    <Image src={p.image} alt={p.name} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                    <span className="badge">{p.badge}</span>
                  </div>
                  <div className="card-body">
                    <div className="card-top"><h3>{p.name}</h3><span className="price">{money(p.price)}</span></div>
                    <p>{p.description}</p>
                    <div className="card-actions">
                      <button className="add-btn" onClick={() => add(p.id)}>Add to order</button>
                      <span className="note">{p.category === "food" ? "Fresh" : "Made to order"}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="note reveal" style={{ marginTop: 18 }}>* Prices shown in USD. Pickup at our North Loop counter. Secure online payment via Stripe when configured.</p>
          </div>
        </section>

        <section className="featured" id="featured">
          <div className="wrap">
            <div className="section-head">
              <div><div className="label">House favorites</div><h2 className="reveal">A little extra,<br />worth the detour.</h2></div>
              <p className="reveal">Signatures our regulars keep coming back for.</p>
            </div>
            <div className="feat-card reveal">
              <div className="feat-media">
                <Image src="https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Cappuccino with latte art" fill sizes="(max-width: 980px) 100vw, 55vw" />
              </div>
              <div className="feat-body">
                <div className="label">Signature drink</div>
                <h3>The North Loop Cappuccino</h3>
                <p>Rich espresso, silky microfoam, and a finish that lingers. Simple, balanced, unforgettable.</p>
                <div className="feat-price">{money(5.25)}</div>
                <div><button className="btn btn-primary" onClick={() => add("cap")}>Add to order</button></div>
              </div>
            </div>
          </div>
        </section>

        <section className="story" id="story">
          <div className="wrap story-grid">
            <div className="story-media reveal-img">
              <Image src="https://images.pexels.com/photos/5865195/pexels-photo-5865195.jpeg?auto=compress&cs=tinysrgb&w=1000" alt="Barista preparing coffee" fill sizes="(max-width: 980px) 100vw, 45vw" />
            </div>
            <div className="story-copy">
              <div className="label reveal">Our story</div>
              <h2 className="reveal">A neighborhood spot, built on good coffee.</h2>
              <p className="reveal">North Loop Coffee started with a simple idea: a place where the coffee is serious but the atmosphere isn’t. We roast in small batches, know our regulars by name, and believe the best cup is the one you have time to enjoy.</p>
              <p className="reveal">Whether you’re grabbing a quick espresso or settling in for the afternoon, there’s a seat waiting for you.</p>
              <div className="pillars">
                <div className="pillar reveal"><strong>Thoughtfully sourced</strong><span>Beans chosen for flavor, quality, and the people behind them.</span></div>
                <div className="pillar reveal"><strong>Roasted in small batches</strong><span>So every cup tastes fresh and full of character.</span></div>
                <div className="pillar reveal"><strong>Made to feel welcoming</strong><span>Warm light, good music, and no rush to leave.</span></div>
                <div className="pillar reveal"><strong>Rooted in North Loop</strong><span>A local cafe for the neighborhood we call home.</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials">
          <div className="wrap">
            <div className="section-head"><div><div className="label">Loved by locals</div><h2 className="reveal">The neighborhood<br />has good taste.</h2></div></div>
            <div className="quote-grid">
              {[{q:"The latte is genuinely perfect and the space feels like a deep breath. My go-to morning stop.",n:"Maya R.",r:"North Loop regular"},{q:"Ordering ahead is a lifesaver. I walk in, my cappuccino is ready, and it’s great every single time.",n:"Daniel K.",r:"Remote worker"},{q:"You can taste the care — from the beans to the pastries. Easily the best coffee in the neighborhood.",n:"Sofia L.",r:"Weekend visitor"}].map((t)=> (
                <div className="quote reveal" key={t.n}><div className="stars">★★★★★</div><p>“{t.q}”</p><div className="who">{t.n}<span>{t.r}</span></div></div>
              ))}
            </div>
          </div>
        </section>

        <section className="visit" id="visit">
          <div className="visit-grid">
            <div className="visit-media reveal-img">
              <Image src="https://images.pexels.com/photos/28298535/pexels-photo-28298535.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Coffee shop with warm inviting light" fill sizes="(max-width: 980px) 100vw, 50vw" />
            </div>
            <div className="visit-content">
              <div className="label reveal">Visit us</div>
              <h2 className="reveal">Pull up a chair.</h2>
              <p className="reveal">Come in for the coffee, stay for the quiet hum of a good morning. We’ll have a cup ready.</p>
              <div className="details reveal">
                <div className="detail"><div className="k">Address</div><div className="v">112 N 3rd Street<br />Minneapolis, MN 55401</div></div>
                <div className="detail"><div className="k">Hours</div><div className="v">Mon – Fri: 7:00 AM – 6:00 PM<br />Sat – Sun: 8:00 AM – 5:00 PM</div></div>
                <div className="detail"><div className="k">Say hello</div><div className="v">hello@northloop.coffee<br />(612) 555-0148</div></div>
              </div>
              <div className="reveal"><a className="btn btn-light" href="mailto:hello@northloop.coffee">Get in touch</a></div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-inner">
          <div className="footer-col"><div className="footer-brand">North Loop Coffee</div><p>Small-batch coffee, baked fresh, served with care in Minneapolis.</p></div>
          <div className="footer-links"><a href="#menu">Menu</a><a href="#featured">Featured</a><a href="#story">Story</a><a href="#visit">Visit</a><a href="/admin">Admin</a></div>
          <div>© 2026 North Loop Coffee. All rights reserved.</div>
        </div>
      </footer>

      <div className={`overlay ${cartOpen || checkoutOpen ? "open" : ""}`} onClick={() => { setCartOpen(false); setCheckoutOpen(false); }} />
      <aside className={`drawer ${cartOpen ? "open" : ""}`} aria-hidden={!cartOpen}>
        <div className="drawer-head">
          <h3>Your order</h3>
          <button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="Close cart">&times;</button>
        </div>
        <div className="drawer-body">
          {cartLines.length === 0 ? (
            <div className="cart-empty"><div className="big">&#9749;</div><p>Your cart is empty.<br />Pick something delicious.</p><a className="btn btn-ghost btn-sm" href="#menu" onClick={() => setCartOpen(false)}>Browse the menu</a></div>
          ) : cartLines.map(({ product: p, q }) => (
            <div className="cart-item" key={p.id}>
              <Image src={p.image} alt={p.name} width={72} height={72} />
              <div>
                <h4>{p.name}</h4>
                <div className="meta">{money(p.price)}</div>
                <div className="qty">
                  <button aria-label="Decrease" onClick={() => qty(p.id, -1)}>-</button>
                  <span>{q}</span>
                  <button aria-label="Increase" onClick={() => qty(p.id, 1)}>+</button>
                </div>
              </div>
              <div className="line-total">{money(p.price * q)}</div>
            </div>
          ))}
        </div>
        <div className="drawer-foot">
          <div className="totals">
            <div className="row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="row"><span>Estimated tax (8%)</span><span>{money(tax)}</span></div>
            <div className="row total"><span>Total</span><span>{money(total)}</span></div>
          </div>
          <button className="checkout-btn" disabled={count===0} onClick={() => { setCartOpen(false); setCheckoutOpen(true); setResult(null); setErr(""); }}>Checkout for pickup</button>
          <div className="fine">Secure Stripe checkout when configured · demo mode otherwise</div>
        </div>
      </aside>

      <div className={`modal ${checkoutOpen ? "open" : ""}`} aria-hidden={!checkoutOpen}>
        <div className="modal-backdrop" onClick={() => setCheckoutOpen(false)} />
        <div className="modal-panel">
          <div className="modal-head">
            <div><h3>Pickup details</h3><p>We’ll have your order ready at the counter.</p></div>
            <button className="icon-btn" onClick={() => setCheckoutOpen(false)} aria-label="Close">&times;</button>
          </div>
          {!result ? (
            <>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="field"><label htmlFor="name">Full name *</label><input id="name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name" /></div>
                  <div className="field"><label htmlFor="phone">Phone number *</label><input id="phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="(612) 555-0000" /></div>
                  <div className="field"><label htmlFor="pickup">Pickup time *</label>
                    <select id="pickup" value={form.pickup} onChange={e=>setForm({...form,pickup:e.target.value})}>
                      <option>ASAP (about 10–15 min)</option><option>In 20 minutes</option><option>In 30 minutes</option><option>In 45 minutes</option><option>In 1 hour</option>
                    </select>
                  </div>
                  <div className="field"><label htmlFor="pay">Payment</label>
                    <select id="pay" value={form.payment} onChange={e=>setForm({...form,payment:e.target.value})}><option>Pay at pickup</option><option>Pay online (Stripe)</option></select>
                  </div>
                  <div className="field full"><label htmlFor="notes">Order notes (optional)</label><textarea id="notes" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Any allergies or special requests?" /></div>
                </div>
                <div className="pickup-box"><strong>Pickup location:</strong> North Loop Coffee, 112 N 3rd Street, Minneapolis, MN 55401</div>
                {err && <div className="form-err">{err}</div>}
              </div>
              <div className="modal-foot">
                <div className="order-summary-mini">Order total<br /><strong>{money(total)}</strong></div>
                <button className="place-btn" onClick={placeOrder} disabled={loading}>{loading ? "Placing order..." : "Place pickup order"}</button>
              </div>
            </>
          ) : (
            <div className="success">
              <div className="check">&#10003;</div>
              <h3>Order received!</h3>
              <p>Thanks, {form.name.split(" ")[0] || "friend"}. We’re getting it ready for pickup.</p>
              <div className="order-id">Order {result.orderId}</div>
              <p style={{fontSize:14}}>Pickup: {form.pickup} · {money(result.total || total)} · {result.mode === "demo" ? "Demo checkout (no charge)" : "Paid online"}</p>
              <button className="btn btn-primary" style={{marginTop:16}} onClick={() => { setCheckoutOpen(false); setResult(null); }}>Back to menu</button>
            </div>
          )}
        </div>
      </div>

      <div className={`toast ${toast ? "show" : ""}`}>{toast}</div>
    </>
  );
}
