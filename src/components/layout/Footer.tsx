import Link from "next/link";
import { siteConfig } from "@/lib/site";
import CoffeeLogo from "@/components/layout/CoffeeLogo";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/visit", label: "Visit" },
  { href: "/faq", label: "FAQ" },
  { href: "/order/track", label: "Track Order" },
];

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-brand"><CoffeeLogo className="footer-logo" />{siteConfig.name}</div>
            <p>{siteConfig.description}</p>
          </div>
          <nav className="footer-col" aria-label="Footer">
            <div className="footer-head">Explore</div>
            <div className="footer-nav-links">
              {exploreLinks.map(l => <Link key={l.href} href={l.href}>{l.label}</Link>)}
            </div>
          </nav>
          <div className="footer-col">
            <div className="footer-head">Visit Us</div>
            <p>{siteConfig.addressLine1}<br />{siteConfig.addressLine2}</p>
            <p>{siteConfig.hoursWeekdays}<br />{siteConfig.hoursWeekends}</p>
          </div>
          <div className="footer-col">
            <div className="footer-head">Get in Touch</div>
            <p>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><br />
              <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
            </p>
            <div className="footer-socials">
              <a href={siteConfig.instagram} target="_blank" rel="noreferrer">Instagram</a>
              <a href={siteConfig.facebook} target="_blank" rel="noreferrer">Facebook</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {siteConfig.name}. All rights reserved.</span>
          <span>{siteConfig.hoursNote}</span>
        </div>
      </div>
    </footer>
  );
}
