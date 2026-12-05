import { createClient } from '@supabase/supabase-js';
import { promises as fs } from 'fs';
import path from 'path';

export type OrderItem = { id: string; name: string; price: number; qty: number; image?: string };
export type OrderRecord = {
  id: string;
  created_at: string;
  status: 'pending' | 'paid' | 'ready' | 'completed' | 'demo';
  name: string;
  phone: string;
  pickup_time: string;
  payment: string;
  notes?: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  stripe_session_id?: string;
};

const DATA_DIR = path.join(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'orders.json');

function hasSupabase() {
  return !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}

async function readLocal(): Promise<OrderRecord[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(raw) as OrderRecord[];
  } catch {
    return [];
  }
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

export async function listOrders(): Promise<OrderRecord[]> {
  if (hasSupabase()) {
    const sb = getSupabase();
    const { data, error } = await sb.from('orders').select('*').order('created_at', { ascending: false }).limit(100);
    if (error) throw new Error(error.message);
    return (data || []) as OrderRecord[];
  }
  return readLocal();
}

export async function markOrderPaidBySession(sessionId: string) {
  if (hasSupabase()) {
    const sb = getSupabase();
    await sb.from('orders').update({ status: 'paid' }).eq('stripe_session_id', sessionId);
    return;
  }
  const orders = await readLocal();
  const idx = orders.findIndex((o) => o.stripe_session_id === sessionId);
  if (idx >= 0) {
    orders[idx].status = 'paid';
    await writeLocal(orders);
  }
}
