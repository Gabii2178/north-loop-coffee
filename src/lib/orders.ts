import { createClient } from '@supabase/supabase-js';
import { promises as fs } from 'fs';
import path from 'path';

export type OrderItem = { id: string; name: string; price: number; qty: number; image?: string };
export type OrderStatus = 'pending' | 'paid' | 'ready' | 'completed' | 'demo';
export type OrderRecord = {
  id: string;
  created_at: string;
  status: OrderStatus;
  name: string;
  phone: string;
  email?: string;
  pickup_time: string;
  payment: string;
  notes?: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  stripe_session_id?: string;
  stripe_payment_intent?: string;
};

const DATA_DIR = path.join(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'orders.json');
const SERVICE_KEY_HINT = "Reading orders requires SUPABASE_SERVICE_ROLE_KEY (Supabase dashboard → Settings → API → service_role). Orders are still being saved.";

function supabaseUrlOk(): boolean {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
  return !!url && !url.includes("YOUR_PROJECT") && !url.includes("your-project") && url.startsWith("https://");
}

function jwtRole(key: string): string | null {
  if (!key.startsWith("eyJ")) return null;
  try {
    const payload = key.split(".")[1] || "";
    const json = Buffer.from(payload.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
    const role = (JSON.parse(json) as { role?: unknown }).role;
    return typeof role === "string" ? role : null;
  } catch { return null; }
}

function serviceKey(): string | null {
  const k = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  if (!k || k.includes("your-") || k === "your-service-role-key") return null;
  if (k.startsWith("sb_secret_")) return k;
  if (jwtRole(k) === "service_role") return k;
  return null;
}

function anonKey(): string | null {
  const k = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();
  if (!k || k.includes("your-") || k === "your-anon-key") return null;
  if (k.startsWith("sb_publishable_")) return k;
  const role = jwtRole(k);
  if (role === "anon" || role === "authenticated") return k;
  return null;
}

function clientWith(key: string) {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, { auth: { persistSession: false } });
}

/** Reads (list/get/update) need the service-role key — it bypasses RLS. */
function readClient() {
  if (!supabaseUrlOk()) return null;
  const sk = serviceKey();
  return sk ? clientWith(sk) : null;
}

/** Writes (insert) can use service-role, or the publishable/anon key with the insert-only RLS policy. */
function writeClient() {
  if (!supabaseUrlOk()) return null;
  const sk = serviceKey();
  if (sk) return clientWith(sk);
  const ak = anonKey();
  return ak ? clientWith(ak) : null;
}

async function readLocal(): Promise<OrderRecord[]> {
  try { return JSON.parse(await fs.readFile(DATA_FILE, 'utf8')) as OrderRecord[]; } catch { return []; }
}
async function writeLocal(orders: OrderRecord[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(orders, null, 2), 'utf8');
}

export async function createOrder(order: OrderRecord): Promise<OrderRecord> {
  const sb = writeClient();
  if (sb) {
    // No .select() return: with insert-only RLS (anon key), RETURNING would
    // require a SELECT policy and fail. return=minimal is intentional.
    const { error } = await sb.from('orders').insert(order);
    if (error) throw new Error(error.message);
    return order;
  }
  const orders = await readLocal();
  orders.unshift(order);
  await writeLocal(orders);
  return order;
}

export async function listOrders(limit = 100): Promise<OrderRecord[]> {
  if (supabaseUrlOk()) {
    const sb = readClient();
    if (!sb) throw new Error(SERVICE_KEY_HINT);
    const { data, error } = await sb.from('orders').select('*').order('created_at', { ascending: false }).limit(limit);
    if (error) throw new Error(error.message);
    return (data || []) as OrderRecord[];
  }
  return (await readLocal()).slice(0, limit);
}

export async function getOrderById(id: string): Promise<OrderRecord | null> {
  if (supabaseUrlOk()) {
    const sb = readClient();
    if (!sb) throw new Error(SERVICE_KEY_HINT);
    const { data, error } = await sb.from('orders').select('*').eq('id', id).single();
    if (error) return null;
    return data as OrderRecord;
  }
  const orders = await readLocal();
  return orders.find(o => o.id === id) || null;
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  if (supabaseUrlOk()) {
    const sb = readClient();
    if (!sb) throw new Error(SERVICE_KEY_HINT);
    const { error } = await sb.from('orders').update({ status }).eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const orders = await readLocal();
  const idx = orders.findIndex(o => o.id === id);
  if (idx >= 0) { orders[idx].status = status; await writeLocal(orders); }
}

export async function markOrderPaidBySession(sessionId: string) {
  if (supabaseUrlOk()) {
    const sb = readClient();
    if (!sb) throw new Error(SERVICE_KEY_HINT);
    await sb.from('orders').update({ status: 'paid' }).eq('stripe_session_id', sessionId);
    return;
  }
  const orders = await readLocal();
  const idx = orders.findIndex(o => o.stripe_session_id === sessionId);
  if (idx >= 0) { orders[idx].status = 'paid'; await writeLocal(orders); }
}
