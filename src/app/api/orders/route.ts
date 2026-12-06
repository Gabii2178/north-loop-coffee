import { NextResponse } from "next/server";
import { getOrderById, listOrders, updateOrderStatus, type OrderStatus } from "@/lib/orders";
import { clientIp, rateLimit, timingSafeEqualStr } from "@/lib/security";

function authorized(req: Request) {
  const { searchParams } = new URL(req.url);
  const key = searchParams.get("key") || req.headers.get("x-admin-key") || "";
  const adminKey = process.env.ADMIN_KEY || "";
  if (!adminKey) return false; // fail closed when unconfigured
  return timingSafeEqualStr(key, adminKey);
}

function errJson(e: unknown, status = 500) {
  return NextResponse.json({ ok: false, error: e instanceof Error ? e.message : "Server error" }, { status });
}

export async function GET(req: Request) {
  try {
    if (!rateLimit(`orders:${clientIp(req)}`, 60, 60_000)) {
      return NextResponse.json({ ok: false, error: "Too many requests." }, { status: 429 });
    }
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    // Public tracking: single order by id (no admin) — minimal fields
    if (id && !authorized(req)) {
      const o = await getOrderById(id);
      if (!o) return NextResponse.json({ ok: false, error: "Order not found" }, { status: 404 });
      return NextResponse.json({ ok: true, order: { id: o.id, status: o.status, pickup_time: o.pickup_time, total: o.total, created_at: o.created_at, name: o.name } });
    }
    if (!authorized(req)) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    if (id) {
      const o = await getOrderById(id);
      return NextResponse.json({ ok: true, order: o });
    }
    const orders = await listOrders(100);
    return NextResponse.json({ ok: true, orders });
  } catch (e: unknown) {
    return errJson(e, 503);
  }
}

export async function PATCH(req: Request) {
  try {
    if (!rateLimit(`orders-patch:${clientIp(req)}`, 30, 60_000)) {
      return NextResponse.json({ ok: false, error: "Too many requests." }, { status: 429 });
    }
    if (!authorized(req)) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    const body = await req.json().catch(() => ({}));
    const id = String(body.id || "");
    const status = String(body.status || "") as OrderStatus;
    if (!id || !["pending","paid","ready","completed","demo"].includes(status)) {
      return NextResponse.json({ ok: false, error: "Invalid id/status" }, { status: 400 });
    }
    await updateOrderStatus(id, status);
    return NextResponse.json({ ok: true });
  } catch (e: unknown) {
    return errJson(e, 503);
  }
}
