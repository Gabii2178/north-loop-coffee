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

function hasSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  // Ignore placeholder values from .env.example — fall back to local storage
  if (!url || url.includes("YOUR_PROJECT") || url.includes("your-project")) return false;
  if (!key || key.includes("your-") || key === "your-service-role-key") return false;
  return true;
}
function getSupabase() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
}
async function readLocal(): Promise<OrderRecord[]> {
  try { return JSON.parse(await fs.readFile(DATA_FILE, 'utf8')) as OrderRecord[]; } catch { return []; }
}
async function writeLocal(orders: OrderRecord[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(orders, null, 2), 'utf8');
}

export async function createOrder(order: OrderRecord): Promise<OrderRecord> {
  if (hasSupabase()) {
    const sb = getSupabase();
    const { data, error } = await sb.from('orders').insert(order).select().single();
    if (error) throw new Error(error.message);
    return data as OrderRecord;
  }
  const orders = await readLocal();
  orders.unshift(order);
  await writeLocal(orders);
  return order;
}

export async function listOrders(limit = 100): Promise<OrderRecord[]> {
  if (hasSupabase()) {
    const sb = getSupabase();
    const { data, error } = await sb.from('orders').select('*').order('created_at', { ascending: false }).limit(limit);
    if (error) throw new Error(error.message);
    return (data || []) as OrderRecord[];
  }
  return (await readLocal()).slice(0, limit);
}

export async function getOrderById(id: string): Promise<OrderRecord | null> {
  if (hasSupabase()) {
    const sb = getSupabase();
    const { data, error } = await sb.from('orders').select('*').eq('id', id).single();
    if (error) return null;
    return data as OrderRecord;
  }
  const orders = await readLocal();
  return orders.find(o => o.id === id) || null;
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  if (hasSupabase()) {
    const sb = getSupabase();
    const { error } = await sb.from('orders').update({ status }).eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const orders = await readLocal();
  const idx = orders.findIndex(o => o.id === id);
  if (idx >= 0) { orders[idx].status = status; await writeLocal(orders); }
}

export async function markOrderPaidBySession(sessionId: string) {
  if (hasSupabase()) {
    const sb = getSupabase();
    await sb.from('orders').update({ status: 'paid' }).eq('stripe_session_id', sessionId);
    return;
  }
  const orders = await readLocal();
  const idx = orders.findIndex(o => o.stripe_session_id === sessionId);
  if (idx >= 0) { orders[idx].status = 'paid'; await writeLocal(orders); }
}
