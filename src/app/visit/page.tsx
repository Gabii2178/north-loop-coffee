import Image from "next/image";
import { siteConfig } from "@/lib/site";

export const metadata = { title: `Visit — ${siteConfig.name}` };

export default function VisitPage() {
  return (
    <main style={{ paddingTop: 110 }}>
      <section className="visit" style={{ paddingTop: 0 }}>
        <div className="visit-grid">
          <div className="visit-media">
            <Image src="https://images.pexels.com/photos/28298535/pexels-photo-28298535.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Cafe exterior" fill sizes="(max-width: 980px) 100vw, 50vw" />
          </div>
          <div className="visit-content">
            <div className="label">Visit us</div>
            <h2>Pull up a chair.</h2>
            <p>Come in for the coffee, stay for the quiet hum of a good morning. We&rsquo;ll have a cup ready.</p>
            <div className="details">
              <div className="detail"><div className="k">Address</div><div className="v">{siteConfig.addressLine1}<br />{siteConfig.addressLine2}</div></div>
              <div className="detail"><div className="k">Hours</div><div className="v">{siteConfig.hoursWeekdays}<br />{siteConfig.hoursWeekends}<br /><span style={{ color: "#d8b07a", fontSize: 13 }}>{siteConfig.hoursNote}</span></div></div>
              <div className="detail"><div className="k">Contact</div><div className="v">{siteConfig.email}<br />{siteConfig.phone}</div></div>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-light" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.addressLine1 + " " + siteConfig.addressLine2)}`} target="_blank" rel="noreferrer">Get directions</a>
              <a className="btn btn-ghost" style={{ color: "#f6f1eb", borderColor: "rgba(246,241,235,.4)" }} href={`tel:${siteConfig.phone}`}>Call us</a>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: 40 }}>Good to know</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16, marginTop: 20 }}>
            {[
              { t: "Order ahead", d: `Pickup in about ${siteConfig.pickupMinutes} minutes. We'll text your order number.` },
              { t: "Parking", d: "Street parking on 3rd Street and the lot behind the building." },
              { t: "Work-friendly", d: "Fast Wi-Fi, plenty of outlets, and no-steam quiet hours on weekday mornings." },
              { t: "Dogs welcome", d: "Pups get a free puppuccino on the patio, weather permitting." },
            ].map(c => (
              <div key={c.t} style={{ background: "#fbf8f4", border: "1px solid #e7dfd5", borderRadius: 18, padding: 22 }}>
                <h3 style={{ marginTop: 0 }}>{c.t}</h3><p className="muted">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
