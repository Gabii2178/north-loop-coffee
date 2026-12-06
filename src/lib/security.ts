// Server-side security helpers (no secrets logged, no user input echoed raw).

const MAX_NAME = 80;
const MAX_PHONE = 30;
const MAX_EMAIL = 120;
const MAX_NOTES = 500;

function stripControls(s: string): string {
  return s.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
}

export function sanitizeText(input: unknown, max = MAX_NOTES): string {
  if (typeof input !== "string") return "";
  let s = stripControls(input);
  // Remove HTML/script tags (XSS defense-in-depth; React escapes on render too)
  s = s.replace(/<[^>]*>/g, "");
  s = s.replace(/javascript:/gi, "");
  s = s.replace(/on\w+\s*=/gi, "");
  if (s.length > max) s = s.slice(0, max);
  return s;
}

export function sanitizeName(v: unknown): string { return sanitizeText(v, MAX_NAME); }
export function sanitizePhone(v: unknown): string {
  const raw = sanitizeText(v, MAX_PHONE);
  return raw.replace(/[^\d\s().+-]/g, "");
}
export function sanitizeEmail(v: unknown): string | undefined {
  const raw = sanitizeText(v, MAX_EMAIL).toLowerCase();
  if (!raw) return undefined;
  // basic shape check; reject control/angle brackets
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(raw)) return undefined;
  return raw;
}

export function validateCustomer(body: Record<string, unknown>) {
  const name = sanitizeName(body.name);
  const phone = sanitizePhone(body.phone);
  const email = sanitizeEmail(body.email);
  const pickupTime = sanitizeText(body.pickup_time, 60) || "ASAP";
  const payment = sanitizeText(body.payment, 60) || "Pay at pickup";
  const notes = sanitizeText(body.notes, MAX_NOTES);
  const errors: string[] = [];
  if (!name || name.length < 2) errors.push("Name is required.");
  if (!phone || phone.replace(/\D/g, "").length < 7) errors.push("A valid phone number is required.");
  return { name, phone, email, pickupTime, payment, notes, errors };
}

// In-memory rate limiter (per server instance). For multi-instance hosting,
// replace with Redis/Upstash. Protects checkout/admin endpoints from abuse.
const buckets = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit = 30, windowMs = 60_000): boolean {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.resetAt < now) { buckets.set(key, { count: 1, resetAt: now + windowMs }); return true; }
  if (b.count >= limit) return false;
  b.count += 1;
  return true;
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export function timingSafeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
