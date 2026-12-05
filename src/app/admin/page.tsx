"use client";

import { useState } from "react";
import { money } from "@/lib/menu";
import type { OrderRecord } from "@/lib/orders";

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true); setErr("");
    try {
      const res = await fetch(`/api/orders?key=${encodeURIComponent(key)}`);
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to load");
      setOrders(data.orders || []);
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Error");
      setOrders([]);
    } finally { setLoading(false); }
  }

  return (
    <main className="admin-shell">
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: 40, margin: "0 0 8px" }}>North Loop Coffee — Orders</h1>
      <p className="muted" style={{ marginTop: 0 }}>Enter your <code>ADMIN_KEY</code> to view orders (demo/local or Supabase-backed).</p>
      <div style={{ display: "flex", gap: 10, margin: "18px 0 24px", flexWrap: "wrap" }}>
        <input value={key} onChange={(e) => setKey(e.target.value)} placeholder="ADMIN_KEY" style={{ padding: "12px 14px", borderRadius: 10, border: "1px solid #dacec1", minWidth: 260 }} />
        <button className="btn btn-primary" onClick={load} disabled={loading}>{loading ? "Loading..." : "Load orders"}</button>
      </div>
      {err && <p style={{ color: "#b24a3c" }}>{err}</p>}
      <div className="admin-grid">
        {orders.length === 0 && !err && <div className="admin-card muted">No orders loaded.</div>}
        {orders.map((o) => (
          <div className="admin-card" key={o.id}>
            <div className="admin-row">
              <div><strong>{o.id}</strong> <span className="muted">· {new Date(o.created_at).toLocaleString()}</span></div>
              <div><strong>{money(o.total)}</strong> <span className="muted">({o.status})</span></div>
            </div>
            <div className="muted" style={{ marginTop: 6 }}>{o.name} · {o.phone} · Pickup: {o.pickup_time} · {o.payment}</div>
            {o.notes && <div style={{ marginTop: 6 }}>Notes: {o.notes}</div>}
            <div style={{ marginTop: 10, fontSize: 14 }}>
              {o.items.map((i) => <div key={i.id + i.name} className="admin-row"><span>{i.qty} × {i.name}</span><span>{money(i.price * i.qty)}</span></div>)}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
