"use client";
import { useState } from "react";
import { money } from "@/lib/products";

type Tracked = { id: string; status: string; pickup_time: string; total: number; created_at: string; name: string };

export default function TrackPage() {
  const [id, setId] = useState("");
  const [order, setOrder] = useState<Tracked | null>(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function track() {
    setErr(""); setOrder(null); setLoading(true);
    try {
      const res = await fetch(`/api/orders?id=${encodeURIComponent(id.trim())}`);
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Order not found");
      setOrder(data.order);
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Order not found");
    } finally { setLoading(false); }
  }

  const steps = ["pending", "paid", "ready", "completed"];
  return (
    <main style={{ paddingTop: 110 }}>
      <section style={{ paddingTop: 40 }}>
        <div className="wrap" style={{ maxWidth: 720 }}>
          <div className="label">Order tracking</div>
          <h1 style={{ fontSize: 48 }}>Where&rsquo;s my order?</h1>
          <p className="muted">Enter the order number from your confirmation (starts with NL-).</p>
          <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
            <input value={id} onChange={e => setId(e.target.value)} placeholder="NL-12345678" style={{ padding: "14px 16px", borderRadius: 12, border: "1px solid #dacec1", flex: "1 1 260px", font: "inherit" }} />
            <button type="button" className="btn btn-primary" onClick={track} disabled={loading}>{loading ? "Checking..." : "Track order"}</button>
          </div>
          {err && <p style={{ color: "#b24a3c", marginTop: 14 }}>{err}</p>}
          {order && (
            <div style={{ background: "#fbf8f4", border: "1px solid #e7dfd5", borderRadius: 20, padding: 24, marginTop: 22 }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                <strong>{order.id}</strong><span className="muted">{new Date(order.created_at).toLocaleString()}</span>
              </div>
              <p className="muted">For {order.name} · Pickup: {order.pickup_time} · Total {money(order.total)}</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
                {steps.map(s => (
                  <span key={s} style={{ padding: "8px 14px", borderRadius: 999, fontSize: 13, fontWeight: 700, border: "1px solid #ddd2c6", background: order.status === s ? "#2f1f17" : "#fff", color: order.status === s ? "#fff" : "#6d625a" }}>{s}</span>
                ))}
                {order.status === "demo" && <span style={{ padding: "8px 14px", borderRadius: 999, fontSize: 13, fontWeight: 700, background: "#f3ebe1" }}>demo — pay at pickup</span>}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
