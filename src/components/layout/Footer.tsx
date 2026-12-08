import Link from "next/link";
import { siteConfig } from "@/lib/site";
import CoffeeLogo from "@/components/layout/CoffeeLogo";

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <div className="footer-col">
          <div className="footer-brand"><CoffeeLogo className="footer-logo" />{siteConfig.name}</div>
          <p>{siteConfig.description}</p>
          <p style={{ marginTop: 8 }}>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><br />
            <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
          </p>
        </div>
        <div className="footer-links">
          <Link href="/menu">Menu</Link>
          <Link href="/about">Our Story</Link>
          <Link href="/visit">Visit</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/order/track">Track Order</Link>
        </div>
        <div>
          <div>{siteConfig.addressLine1}<br />{siteConfig.addressLine2}</div>
          <div style={{ marginTop: 8 }}>© 2026 {siteConfig.name}. All rights reserved.</div>
          <div style={{ marginTop: 8, display: "flex", gap: 14 }}>
            <a href={siteConfig.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={siteConfig.facebook} target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
