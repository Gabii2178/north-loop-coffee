"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { siteConfig } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/visit", label: "Visit" },
  { href: "/faq", label: "FAQ" },
  { href: "/order/track", label: "Track Order" },
];

export default function Header() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`} id="nav">
      <div className="nav-inner">
        <Link className="brand" href="/"><span className="brand-mark" />{siteConfig.name}</Link>
        <div className="nav-links">
          {links.map(l => <Link key={l.href} className="link-hide" href={l.href}>{l.label}</Link>)}
          <Link className="link-hide" href="/admin">Admin</Link>
          <button className="cart-btn" onClick={() => setOpen(true)} aria-label="Open cart">
            <span className="label-txt">Cart</span>
            <span className="cart-count">{count}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
