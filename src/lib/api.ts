// NEXT_PUBLIC_API_URL wins; NEXT_PUBLIC_SERVER_URL (backend origin, no /api) is the fallback.
export const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:7000";
export const API_URL = process.env.NEXT_PUBLIC_API_URL || `${BASE_URL.replace(/\/$/, "")}/api`;
const TOKEN_KEY = "bechedaw_token";
const USER_KEY = "bechedaw_user";
export const getToken = () => (typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null);
export const setSession = (token: string, user: unknown) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};
export const clearSession = () => { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(USER_KEY); };
export const cachedUser = () => {
  try { return JSON.parse(localStorage.getItem(USER_KEY) || "null"); } catch { return null; }
};

export class ApiError extends Error { status: number; constructor(status: number, message: string) { super(message); this.status = status; } }

// Central client. IMPORTANT: a failed request (network, timeout, Stripe redirect,
// payment verification) must NOT clear a valid session. Only an explicit 401 from
// the session endpoint or logout clears storage.
export async function api<T = any>(path: string, opts: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...opts,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(opts.headers || {}) },
  });
  let body: any = null;
  try { body = await res.json(); } catch { /* empty */ }
  if (!res.ok) throw new ApiError(res.status, body?.message || `Request failed (${res.status})`);
  const data = body?.data ?? body;
  if (Array.isArray(data) && body?.pagination) (data as any).pagination = body.pagination;
  return data;
}
// Verify a Stripe Checkout Session with the backend (Step 14/15): the backend
// retrieves the session from Stripe itself — the browser result is never trusted.
export async function checkoutVerify(sessionId: string, orderId: string) {
  return api<any>("/orders/verify-payment", { method: "POST", body: JSON.stringify({ orderId, sessionId, session_id: sessionId }) });
}
export const fmtBDT = (n: number) => "৳" + Number(n || 0).toLocaleString("en-IN");
export const imgbbUpload = async (file: File): Promise<string> => {
  const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!key) throw new Error("Image upload is not configured (set NEXT_PUBLIC_IMGBB_API_KEY) — paste an image URL instead");
  const fd = new FormData(); fd.append("image", file);
  const r = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body: fd });
  const d = await r.json();
  if (!r.ok) throw new Error(d?.error?.message || "Upload failed");
  return d.data.url;
};
