import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, PRODUCT_MAP, money } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return PRODUCTS.map(p => ({ id: p.id }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const p = PRODUCT_MAP[params.id];
  if (!p) notFound();
  const related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 3);
  return (
    <main style={{ paddingTop: 110 }}>
      <section style={{ paddingTop: 40 }}>
        <div className="wrap">
          <Link href="/menu" className="muted" style={{ fontSize: 14 }}>← Back to menu</Link>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginTop: 24 }} className="product-detail">
            <div style={{ borderRadius: 28, overflow: "hidden", position: "relative", minHeight: 420, background: "#ddd3c8" }}>
              <Image src={p.image} alt={p.name} fill sizes="(max-width: 980px) 100vw, 50vw" />
              {p.badge && <span className="badge">{p.badge}</span>}
            </div>
            <div>
              <div className="label">{p.category}</div>
              <h1 style={{ fontSize: 48, margin: "0 0 12px" }}>{p.name}</h1>
              <div style={{ color: "#c8873a", marginBottom: 12 }}>{"★".repeat(Math.round(p.rating))} <span style={{ color: "#6d625a" }}>{p.rating} · {p.reviews} reviews{p.calories ? ` · ${p.calories} cal` : ""}</span></div>
              <div style={{ fontSize: 28, fontFamily: "Georgia, serif", marginBottom: 16 }}>{money(p.price)} {p.compareAt && <s style={{ fontSize: 18, color: "#6d625a" }}>{money(p.compareAt)}</s>}</div>
              <p style={{ color: "#5f5651", fontSize: 17, lineHeight: 1.7 }}>{p.description}</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "16px 0" }}>
                {p.tags.map(t => <span key={t} className="tag" style={{ display: "inline-block", fontSize: 11, fontWeight: 700, background: "#f0e8de", padding: "6px 10px", borderRadius: 999 }}>{t}</span>)}
              </div>
              <AddToCartButton id={p.id} disabled={!p.available} />
              <p className="muted" style={{ marginTop: 14, fontSize: 14 }}>Pickup at {siteConfig.name}, {siteConfig.addressLine1} · Ready in ~{siteConfig.pickupMinutes} min</p>
              <p className="muted" style={{ fontSize: 14 }}>Questions? {siteConfig.email} · {siteConfig.phone}</p>
            </div>
          </div>

          {related.length > 0 && (
            <div style={{ marginTop: 64 }}>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: 36, marginBottom: 20 }}>You may also love</h2>
              <div className="menu-grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
                {related.map(r => <ProductCard key={r.id} p={r} />)}
              </div>
            </div>
          )}
        </div>
      </section>
      <style>{`@media(max-width:980px){.product-detail{grid-template-columns:1fr!important}}`}</style>
    </main>
  );
}
