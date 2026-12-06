"use client";

import { useEffect, useState } from "react";
import { money } from "@/lib/products";
import type { OrderRecord, OrderStatus } from "@/lib/orders";

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [savedKey, setSavedKey] = useState("");

  // Entry is hidden: reach this page via /admin?key=YOUR_ADMIN_KEY (bookmark it privately).
  // Middleware verifies the key and sets an httpOnly cookie, so reloads keep access briefly.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("key") || "";
    let stored = "";
    try { stored = localStorage.getItem("nlc_admin_key") || ""; } catch {}
    const k = fromUrl || stored;
    if (k) { setKey(k); void load(k); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function load(k = key) {
    setLoading(true); setErr("");
    try {
      const res = await fetch(`/api/orders?key=${encodeURIComponent(k)}`);
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to load");
      setOrders(data.orders || []);
      setSavedKey(k);
      try { localStorage.setItem("nlc_admin_key", k); } catch {}
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Error");
      setOrders([]);
    } finally { setLoading(false); }
  }

  async function setStatus(id: string, status: OrderStatus) {
    const k = savedKey || key;
    const res = await fetch(`/api/orders?key=${encodeURIComponent(k)}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  }

  const stats = {
    total: orders.reduce((s, o) => s + o.total, 0),
    count: orders.length,
    pending: orders.filter(o => o.status === "pending" || o.status === "demo").length,
    revenuePaid: orders.filter(o => o.status === "paid" || o.status === "completed").reduce((s, o) => s + o.total, 0),
  };

  return (
    <main className="admin-shell">
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: 40, margin: "0 0 8px" }}>North Loop Coffee - Orders</h1>
      <p className="muted" style={{ marginTop: 0 }}>Enter your <code>ADMIN_KEY</code> to view orders (demo/local or Supabase-backed). Set status to move orders through the kitchen.</p>
      <div style={{ display: "flex", gap: 10, margin: "18px 0 24px", flexWrap: "wrap" }}>
        <input value={key} onChange={(e) => setKey(e.target.value)} placeholder="ADMIN_KEY" style={{ padding: "12px 14px", borderRadius: 10, border: "1px solid #dacec1", minWidth: 260 }} />
        <button type="button" className="btn btn-primary" onClick={() => load()} disabled={loading}>{loading ? "Loading..." : "Load orders"}</button>
      </div>
      {err && <p style={{ color: "#b24a3c" }}>{err}</p>}
      {orders.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12, marginBottom: 20 }}>
          <div className="admin-card"><div className="muted">Orders</div><div style={{ fontSize: 28, fontFamily: "Georgia, serif" }}>{stats.count}</div></div>
          <div className="admin-card"><div className="muted">Gross total</div><div style={{ fontSize: 28, fontFamily: "Georgia, serif" }}>{money(stats.total)}</div></div>
          <div className="admin-card"><div className="muted">Paid revenue</div><div style={{ fontSize: 28, fontFamily: "Georgia, serif" }}>{money(stats.revenuePaid)}</div></div>
          <div className="admin-card"><div className="muted">Awaiting pickup</div><div style={{ fontSize: 28, fontFamily: "Georgia, serif" }}>{stats.pending}</div></div>
        </div>
      )}
      <div className="admin-grid">
        {orders.length === 0 && !err && <div className="admin-card muted">No orders loaded.</div>}
        {orders.map((o) => (
          <div className="admin-card" key={o.id}>
            <div className="admin-row">
              <div><strong>{o.id}</strong> <span className="muted">· {new Date(o.created_at).toLocaleString()}</span></div>
              <div><strong>{money(o.total)}</strong> <span className="muted">({o.status})</span></div>
            </div>
            <div className="muted" style={{ marginTop: 6 }}>{o.name} · {o.phone}{o.email ? ` · ${o.email}` : ""} · Pickup: {o.pickup_time} · {o.payment}</div>
            {o.notes && <div style={{ marginTop: 6 }}>Notes: {o.notes}</div>}
            <div style={{ marginTop: 10, fontSize: 14 }}>
              {o.items.map((i) => <div key={i.id + i.name} className="admin-row"><span>{i.qty} × {i.name}</span><span>{money(i.price * i.qty)}</span></div>)}
            </div>
            <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {(["pending","paid","ready","completed","demo"] as OrderStatus[]).map(s => (
                <button key={s} type="button" onClick={() => setStatus(o.id, s)}
                  style={{ padding: "8px 12px", borderRadius: 999, border: o.status === s ? "1px solid #2f1f17" : "1px solid #ddd2c6", background: o.status === s ? "#2f1f17" : "#fff", color: o.status === s ? "#fff" : "#2f1f17", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
