"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { siteConfig } from "@/lib/site";
import CoffeeLogo from "@/components/layout/CoffeeLogo";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/visit", label: "Visit" },
  { href: "/faq", label: "FAQ" },
  { href: "/order/track", label: "Track Order" },
];

function normalizePath(path: string) {
  if (path === "/") return "/";
  if (path.startsWith("/menu")) return "/menu";
  if (path.startsWith("/order/track")) return "/order/track";
  return "/" + path.split("/")[1];
}

export default function Header() {
  const { count, setOpen } = useCart();
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePath, setActivePath] = useState(() => normalizePath(pathname));
  const [indicator, setIndicator] = useState({ x: 0, y: 0, width: 0, ready: false });
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    const onResize = () => { if (window.innerWidth > 700) setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, [menuOpen]);
  useEffect(() => { setActivePath(normalizePath(pathname)); }, [pathname]);
  useEffect(() => {
    const measure = () => {
      const container = linksRef.current;
      if (!container) return;
      const link = container.querySelector<HTMLElement>(`a[data-nav="${activePath}"]`);
      if (!link) { setIndicator(i => ({ ...i, ready: false })); return; }
      setIndicator({ x: link.offsetLeft, y: link.offsetTop + link.offsetHeight + 3, width: link.offsetWidth, ready: true });
    };
    measure();
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", measure); };
  }, [activePath]);
  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`} id="nav">
      <div className="nav-inner">
        <Link className="brand" href="/" onClick={() => { setMenuOpen(false); setActivePath("/"); }}><CoffeeLogo />{siteConfig.name}</Link>
        <div className="nav-links" ref={linksRef}>
          {links.map(l => (
            <Link
              key={l.href}
              data-nav={l.href}
              className={`link-hide${activePath === l.href ? " active" : ""}`}
              href={l.href}
              aria-current={activePath === l.href ? "page" : undefined}
              onClick={() => { setActivePath(l.href); setMenuOpen(false); }}
            >{l.label}</Link>
          ))}
          <span
            className="nav-indicator"
            aria-hidden="true"
            style={{ transform: `translate(${indicator.x}px, ${indicator.y}px)`, width: indicator.width, opacity: indicator.ready ? 1 : 0 }}
          />
          <button className="cart-btn" onClick={() => { setOpen(true); setMenuOpen(false); }} aria-label="Open cart">
            <span className="label-txt">Cart</span>
            <span className="cart-count">{count}</span>
          </button>
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(o => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            )}
          </button>
        </div>
      </div>
      <div className={`mobile-menu${menuOpen ? " open" : ""}`} id="mobile-menu">
        <div className="mobile-menu-inner">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => { setMenuOpen(false); setActivePath(l.href); }}>
              <span>{l.label}</span><span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
