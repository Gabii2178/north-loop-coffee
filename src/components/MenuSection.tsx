"use client";
import { useMemo, useState } from "react";
import { PRODUCTS, CATEGORIES, type Category } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function MenuSection({ initialFilter = "all" }: { initialFilter?: Category | "all" }) {
  const [filter, setFilter] = useState<Category | "all">(initialFilter);
  const [query, setQuery] = useState("");
  const items = useMemo(() => {
    let list = PRODUCTS.filter(p => p.available);
    if (filter !== "all") list = list.filter(p => p.category === filter);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.join(" ").includes(q));
    }
    return list;
  }, [filter, query]);

  return (
    <div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 18 }}>
        <div className="filters" style={{ marginBottom: 0 }}>
          {CATEGORIES.map(c => (
            <button key={c.id} type="button" className={`filter ${filter === c.id ? "active" : ""}`} onClick={() => setFilter(c.id)}>{c.label}</button>
          ))}
        </div>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search drinks, pastry, beans..." style={{ padding: "12px 16px", borderRadius: 999, border: "1px solid #ddd2c6", font: "inherit", minWidth: 240 }} />
      </div>
      {items.length === 0 ? (
        <p className="muted">No items match that search. Try another keyword.</p>
      ) : (
        <div className="menu-grid">
          {items.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      )}
    </div>
  );
}
