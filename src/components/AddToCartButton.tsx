"use client";
import { useState } from "react";
import { useCart } from "@/lib/cart";

export default function AddToCartButton({ id, disabled }: { id: string; disabled?: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <div className="qty" style={{ marginTop: 0, border: "1px solid #ddd2c6", borderRadius: 999, padding: "6px 10px", background: "#fff" }}>
        <button type="button" onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Decrease">-</button>
        <span>{qty}</span>
        <button type="button" onClick={() => setQty(q => Math.min(20, q + 1))} aria-label="Increase">+</button>
      </div>
      <button type="button" className="btn btn-primary" disabled={disabled} onClick={() => add(id, qty)}>{disabled ? "Sold out" : "Add to order"}</button>
    </div>
  );
}
