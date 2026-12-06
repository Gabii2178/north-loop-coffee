import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function SuccessPage({ searchParams }: { searchParams: { order?: string; session_id?: string } }) {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "120px 24px 40px", background: "#faf6f1", color: "#2f1f17" }}>
      <div style={{ maxWidth: 560, width: "100%", background: "#fbf8f4", border: "1px solid #e6ddd2", borderRadius: 24, padding: 36, textAlign: "center" }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#eaf1e8", color: "#4f7a4a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, margin: "0 auto 18px" }}>✓</div>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: 40, margin: "0 0 10px" }}>Payment received</h1>
        <p style={{ color: "#6d625a", margin: "0 0 10px" }}>Thanks for your order. We&rsquo;re getting it ready for pickup at {siteConfig.name}.</p>
        {searchParams.order && <div style={{ display: "inline-block", margin: "10px 0 18px", padding: "10px 16px", background: "#f3ebe1", borderRadius: 10, fontWeight: 700 }}>Order {searchParams.order}</div>}
        {searchParams.session_id && <p style={{ color: "#7a716b", fontSize: 12, wordBreak: "break-all" }}>Stripe session: {searchParams.session_id}</p>}
        <p style={{ color: "#6d625a", fontSize: 14 }}>Track your order anytime on the <Link href={`/order/track?id=${searchParams.order || ""}`}>tracking page</Link>.</p>
        <div style={{ marginTop: 22, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/menu" style={{ display: "inline-block", padding: "14px 24px", borderRadius: 999, background: "#c8873a", color: "#fff", fontWeight: 700, textDecoration: "none" }}>Back to menu</Link>
          <Link href="/" style={{ display: "inline-block", padding: "14px 24px", borderRadius: 999, border: "1px solid rgba(47,31,23,.22)", color: "#2f1f17", fontWeight: 700, textDecoration: "none" }}>Home</Link>
        </div>
      </div>
    </main>
  );
}
