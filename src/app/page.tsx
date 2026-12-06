import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const popular = PRODUCTS.filter(p => p.popular);
  const featured = PRODUCTS.filter(p => p.featured);
  return (
    <main id="top">
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="eyebrow hero-anim">{siteConfig.city} · Est. 2026</div>
            <h1 className="hero-anim">{siteConfig.tagline}</h1>
            <p className="lead hero-anim">Small-batch roasts, warm light, and a table that&rsquo;s yours for as long as you need it. Order ahead for pickup — we&rsquo;ll have it ready in about {siteConfig.pickupMinutes} minutes.</p>
            <div className="hero-actions hero-anim">
              <Link className="btn btn-primary" href="/menu">Order online</Link>
              <Link className="btn btn-ghost" href="/visit">Find the shop</Link>
            </div>
            <div className="trust hero-anim">
              <div><strong>Small-batch</strong>Roasted with care</div>
              <div><strong>Order ahead</strong>Pickup in ~{siteConfig.pickupMinutes} min</div>
              <div><strong>Baked fresh</strong>Every morning</div>
            </div>
          </div>
          <div className="hero-media hero-anim-img">
            <Image src="https://images.pexels.com/photos/2159074/pexels-photo-2159074.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Warm coffee shop interior" fill priority sizes="(max-width: 980px) 100vw, 50vw" />
            <div className="float-note">Pickup in ~{siteConfig.pickupMinutes} min</div>
            <div className="hero-badge"><strong>Open daily</strong>{siteConfig.hoursWeekdays.split(": ").slice(1).join(": ")}</div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <div><div className="label">Most loved</div><h2 className="reveal">Our regulars keep<br />coming back for these.</h2></div>
            <p className="reveal">The signatures, the slow-steeped cold brew, and the croissant that sells out by 10 AM.</p>
          </div>
          <div className="menu-grid">
            {popular.slice(0, 4).map(p => <ProductCard key={p.id} p={p} />)}
          </div>
          <div style={{ marginTop: 18 }} className="reveal">
            <Link className="btn btn-ghost" href="/menu">See the full menu →</Link>
          </div>
        </div>
      </section>

      <section className="menu">
        <div className="wrap">
          <div className="section-head">
            <div><div className="label">House favorites</div><h2 className="reveal">A little extra,<br />worth the detour.</h2></div>
            <p className="reveal">Seasonal picks and signatures crafted to be remembered.</p>
          </div>
          <div className="menu-grid">
            {featured.map(p => <ProductCard key={p.id} p={p} />)}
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
            <p className="reveal">{siteConfig.name} started with a simple idea: a place where the coffee is serious but the atmosphere isn&rsquo;t. We roast in small batches, know our regulars by name, and believe the best cup is the one you have time to enjoy.</p>
            <p className="reveal">Whether you&rsquo;re grabbing a quick espresso or settling in for the afternoon, there&rsquo;s a seat waiting for you.</p>
            <div className="pillars">
              <div className="pillar reveal"><strong>Thoughtfully sourced</strong><span>Beans chosen for flavor, quality, and the people behind them.</span></div>
              <div className="pillar reveal"><strong>Roasted in small batches</strong><span>So every cup tastes fresh and full of character.</span></div>
              <div className="pillar reveal"><strong>Made to feel welcoming</strong><span>Warm light, good music, and no rush to leave.</span></div>
              <div className="pillar reveal"><strong>Rooted in {siteConfig.city}</strong><span>A local cafe for the neighborhood we call home.</span></div>
            </div>
            <div style={{ marginTop: 22 }} className="reveal"><Link className="btn btn-primary" href="/about">Read our story</Link></div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="wrap">
          <div className="section-head"><div><div className="label">Loved by locals</div><h2 className="reveal">The neighborhood<br />has good taste.</h2></div></div>
          <div className="quote-grid">
            {[
              { q: "The latte is genuinely perfect and the space feels like a deep breath. My go-to morning stop.", n: "Maya R.", r: "North Loop regular" },
              { q: "Ordering ahead is a lifesaver. I walk in, my cappuccino is ready, and it's great every single time.", n: "Daniel K.", r: "Remote worker" },
              { q: "You can taste the care — from the beans to the pastries. Easily the best coffee in the neighborhood.", n: "Sofia L.", r: "Weekend visitor" },
            ].map(t => (
              <div className="quote reveal" key={t.n}><div className="stars">★★★★★</div><p>“{t.q}”</p><div className="who">{t.n}<span>{t.r}</span></div></div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div><div className="label">Take home</div><h2 className="reveal">Fresh beans, roasted<br />for your kitchen.</h2></div>
            <Link className="btn btn-ghost reveal" href="/menu">Shop beans</Link>
          </div>
          <div className="menu-grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
            {PRODUCTS.filter(p => p.category === "beans").map(p => <ProductCard key={p.id} p={p} />)}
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
            <p className="reveal">Come in for the coffee, stay for the quiet hum of a good morning. We&rsquo;ll have a cup ready.</p>
            <div className="details reveal">
              <div className="detail"><div className="k">Address</div><div className="v">{siteConfig.addressLine1}<br />{siteConfig.addressLine2}</div></div>
              <div className="detail"><div className="k">Hours</div><div className="v">{siteConfig.hoursWeekdays}<br />{siteConfig.hoursWeekends}</div></div>
              <div className="detail"><div className="k">Say hello</div><div className="v">{siteConfig.email}<br />{siteConfig.phone}</div></div>
            </div>
            <div className="reveal"><Link className="btn btn-light" href="/visit">Plan your visit</Link></div>
          </div>
        </div>
      </section>
    </main>
  );
}
