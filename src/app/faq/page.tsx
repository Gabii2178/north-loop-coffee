import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata = { title: `FAQ — ${siteConfig.name}` };

const faqs = [
  { q: "How does pickup ordering work?", a: `Browse the menu, add items to your cart, and checkout. We'll prepare your order in about ${siteConfig.pickupMinutes} minutes. Show your order number at the counter.` },
  { q: "Can I pay online?", a: "Yes — choose “Pay online (Stripe)” at checkout for secure card payment. Or pay at pickup. Demo mode records orders without charging." },
  { q: "Do you offer dairy-free options?", a: "Absolutely. Oat, almond, and soy milk are available for most drinks at no extra confusion — just add a note or pick in store." },
  { q: "Can I buy beans to take home?", a: "Yes, our house blend and single-origin beans are in the Beans section. Roasted weekly, whole bean (ground on request)." },
  { q: "How do I track my order?", a: "Use the Track Order page with the order number from your confirmation (it starts with NL-)." },
  { q: "What are your hours?", a: `${siteConfig.hoursWeekdays}; ${siteConfig.hoursWeekends}. ${siteConfig.hoursNote}` },
];

export default function FaqPage() {
  return (
    <main style={{ paddingTop: 110 }}>
      <section style={{ paddingTop: 40 }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <div className="label">Help</div>
          <h1 style={{ fontSize: 52 }}>Frequently asked questions</h1>
          <div style={{ display: "grid", gap: 14, marginTop: 28 }}>
            {faqs.map(f => (
              <details key={f.q} style={{ background: "#fbf8f4", border: "1px solid #e7dfd5", borderRadius: 16, padding: "18px 20px" }}>
                <summary style={{ fontWeight: 700, cursor: "pointer" }}>{f.q}</summary>
                <p className="muted" style={{ marginBottom: 0 }}>{f.a}</p>
              </details>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>Still need help? <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> · {siteConfig.phone} · <Link href="/visit">Visit us</Link></p>
        </div>
      </section>
    </main>
  );
}
