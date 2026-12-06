"use client";
import Image from "next/image";
import Link from "next/link";
import { money, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";

export default function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  return (
    <article className="card">
      <div className="card-media">
        <Link href={`/menu/${p.id}`} aria-label={p.name}><Image src={p.image} alt={p.name} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" /></Link>
        {p.badge && <span className="badge">{p.badge}</span>}
        {p.compareAt && <span className="badge" style={{ left: "auto", right: 14, background: "#2f1f17", color: "#fff" }}>Save {money(p.compareAt - p.price)}</span>}
      </div>
      <div className="card-body">
        <div className="card-top">
          <h3><Link href={`/menu/${p.id}`}>{p.name}</Link></h3>
          <span className="price">{money(p.price)}</span>
        </div>
        {p.compareAt && <div className="note"><s>{money(p.compareAt)}</s></div>}
        <div className="note" style={{ color: "#c8873a" }}>{"★".repeat(Math.round(p.rating))} <span style={{ color: "#6d625a" }}>{p.rating} ({p.reviews}){p.calories ? ` · ${p.calories} cal` : ""}</span></div>
        <p>{p.description}</p>
        <div className="card-actions">
          <button type="button" className="add-btn" onClick={() => add(p.id)} disabled={!p.available}>{p.available ? "Add to order" : "Sold out"}</button>
          <Link className="note" href={`/menu/${p.id}`}>Details →</Link>
        </div>
      </div>
    </article>
  );
}
