import { NextResponse } from "next/server";
import { listOrders } from "@/lib/orders";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const key = searchParams.get("key") || "";
  const adminKey = process.env.ADMIN_KEY || "change-me";
  if (key !== adminKey) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const orders = await listOrders();
  return NextResponse.json({ ok: true, orders });
}
