"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { PRODUCT_MAP } from "@/lib/products";
import { siteConfig } from "@/lib/site";

export type CartLine = { id: string; qty: number; notes?: string };
type CartCtx = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  tax: number;
  total: number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
};
const Ctx = createContext<CartCtx | null>(null);
const KEY = "nlc_cart_v2";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { const raw = JSON.parse(localStorage.getItem(KEY) || "[]"); if (Array.isArray(raw)) setLines(raw); } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch {} }, [lines]);

  const add = useCallback((id: string, qty = 1) => {
    if (!PRODUCT_MAP[id]) return;
    setLines(prev => {
      const ex = prev.find(l => l.id === id);
      if (ex) return prev.map(l => l.id === id ? { ...l, qty: Math.min(20, l.qty + qty) } : l);
      return [...prev, { id, qty }];
    });
    setOpen(true);
  }, []);
  const setQty = useCallback((id: string, qty: number) => {
    setLines(prev => qty <= 0 ? prev.filter(l => l.id !== id) : prev.map(l => l.id === id ? { ...l, qty } : l));
  }, []);
  const remove = useCallback((id: string) => setLines(prev => prev.filter(l => l.id !== id)), []);
  const clear = useCallback(() => setLines([]), []);

  const { count, subtotal } = useMemo(() => {
    let c = 0, s = 0;
    for (const l of lines) { const p = PRODUCT_MAP[l.id]; if (!p) continue; c += l.qty; s += p.price * l.qty; }
    return { count: c, subtotal: s };
  }, [lines]);
  const tax = subtotal * siteConfig.taxRate;
  const total = subtotal + tax;

  const value: CartCtx = { lines, count, subtotal, tax, total, add, setQty, remove, clear, open, setOpen };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
