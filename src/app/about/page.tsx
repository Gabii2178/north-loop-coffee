import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata = { title: `Our Story — ${siteConfig.name}` };

export default function AboutPage() {
  return (
    <main style={{ paddingTop: 110 }}>
      <section style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="label">Our story</div>
          <h1 style={{ fontSize: 56, maxWidth: 700 }}>A neighborhood spot, built on good coffee.</h1>
          <p style={{ fontSize: 18, color: "#5f5651", maxWidth: 720, lineHeight: 1.8 }}>
            {siteConfig.name} started with a simple idea: a place where the coffee is serious but the atmosphere isn&rsquo;t.
            We roast in small batches, source thoughtfully, and believe the best cup is the one you have time to enjoy.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20, marginTop: 36 }}>
            <div style={{ borderRadius: 22, overflow: "hidden", position: "relative", minHeight: 320 }}>
              <Image src="https://images.pexels.com/photos/5865195/pexels-photo-5865195.jpeg?auto=compress&cs=tinysrgb&w=1000" alt="Barista at work" fill sizes="50vw" />
            </div>
            <div style={{ borderRadius: 22, overflow: "hidden", position: "relative", minHeight: 320 }}>
              <Image src="https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=1000" alt="Fresh roasted beans" fill sizes="50vw" />
            </div>
            <div style={{ background: "#f3ede6", borderRadius: 22, padding: 28 }}>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: 28, marginTop: 0 }}>How we work</h3>
              <ul style={{ lineHeight: 2, color: "#5f5651" }}>
                <li>Beans roasted weekly, in small batches</li>
                <li>Pastries baked fresh every morning</li>
                <li>Order ahead, pickup in minutes</li>
                <li>Community first, always</li>
              </ul>
              <Link className="btn btn-primary" href="/menu" style={{ marginTop: 12 }}>Order now</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
