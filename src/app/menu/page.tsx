import { Suspense } from "react";
import MenuSection from "@/components/MenuSection";
import { siteConfig } from "@/lib/site";

export const metadata = { title: `Menu — ${siteConfig.name}`, description: "Browse coffee, cold drinks, food, beans and merch. Order online for pickup." };

export default function MenuPage() {
  return (
    <main style={{ paddingTop: 110 }}>
      <section className="menu" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="section-head">
            <div><div className="label">Order online</div><h2>Made by hand,<br />ready when you are.</h2></div>
            <p>Pickup at {siteConfig.name} in about {siteConfig.pickupMinutes} minutes. Filter by category or search your favorite.</p>
          </div>
          <Suspense fallback={<p className="muted">Loading menu...</p>}>
            <MenuSection />
          </Suspense>
          <p className="note" style={{ marginTop: 18 }}>* Prices in USD. Tax calculated at checkout. Secure online payment via Stripe when configured.</p>
        </div>
      </section>
    </main>
  );
}
