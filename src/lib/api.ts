"use client";
// The MaxMen customer API (backend/FRONTEND_API.md). One base URL, tokens in localStorage,
// one shared refresh on `token_expired`, and every error as an ApiError carrying the API's
// stable `code`, a message that is safe to show, and the `field` at fault.

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://api.maxmen.in").replace(/\/$/, "");
// The API only answers browsers on its CORS list (maxmen.in, www.maxmen.in). In development the
// site runs on localhost, so calls go through the dev server's same-origin proxy (next.config.ts).
export const API_BASE = process.env.NODE_ENV === "development" ? "/mm-api" : API_URL;
const KEY = "mm.auth";

type Tokens = { access_token: string; refresh_token: string };

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public field?: string,
    public retryAfter?: number,
  ) {
    super(message);
  }
}

export function getTokens(): Tokens | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Tokens) : null;
  } catch {
    return null;
  }
}
export function setTokens(t: Tokens) {
  localStorage.setItem(KEY, JSON.stringify({ access_token: t.access_token, refresh_token: t.refresh_token }));
}
export function clearTokens() {
  localStorage.removeItem(KEY);
}

async function toError(res: Response): Promise<ApiError> {
  let body: { error?: { code?: string; message?: string; field?: string } } = {};
  try { body = await res.json(); } catch { /* not JSON */ }
  const ra = Number(res.headers.get("Retry-After"));
  return new ApiError(
    res.status,
    body.error?.code ?? (res.status >= 500 ? "internal_error" : "unknown"),
    body.error?.message ?? "Something went wrong. Please try again.",
    body.error?.field,
    Number.isFinite(ra) && ra > 0 ? ra : undefined,
  );
}

async function send(method: string, path: string, body?: unknown, token?: string): Promise<Response> {
  try {
    return await fetch(`${API_BASE}/api/v1${path}`, {
      method,
      headers: {
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, "network_error", "Something went wrong. Please check your connection and try again.");
  }
}

// Several calls can fail with token_expired at once: they share one refresh.
let refreshing: Promise<boolean> | null = null;
function refresh(): Promise<boolean> {
  if (!refreshing) {
    refreshing = (async () => {
      const t = getTokens();
      if (!t) return false;
      const res = await send("POST", "/auth/refresh", { refresh_token: t.refresh_token });
      if (!res.ok) { clearTokens(); return false; }
      setTokens(await res.json());
      return true;
    })().finally(() => { refreshing = null; });
  }
  return refreshing;
}

/** Call the API. `auth` adds the Bearer token and refreshes it once if it has expired. */
export async function api<T>(method: string, path: string, body?: unknown, auth = true): Promise<T> {
  let res = await send(method, path, body, auth ? getTokens()?.access_token : undefined);
  if (auth && res.status === 401) {
    const err = await toError(res);
    if (err.code === "token_expired" && (await refresh())) {
      res = await send(method, path, body, getTokens()?.access_token);
    } else {
      // token_revoked, invalid_token or a failed refresh: the session is over.
      clearTokens();
      throw err;
    }
  }
  if (!res.ok) {
    const err = await toError(res);
    if (res.status === 401) clearTokens();
    throw err;
  }
  return (res.status === 204 ? undefined : await res.json()) as T;
}

// ---- Shapes used by the onboarding flow -------------------------------------------------------

export type NextAction =
  | "submit_intake" | "pay_consultation" | "book_consultation" | "await_consultation"
  | "choose_plan" | "in_program" | "completed";

export type Consultation = {
  id: string;
  kind: "instant" | "scheduled";
  mode: "phone" | "video";
  status: "BOOKED" | "NO_ANSWER" | "COMPLETED" | string;
  due_at: string;
  meet_link: string | null;
  can_reschedule: boolean;
  attempts: number;
};

export type Me = {
  id: string;
  phone: string;
  name: string | null;
  concern_category: string | null;
  next_action: NextAction | string;
  consultation: Consultation | null;
};

export type Option = { key: string; label: string };
export type IntakeConfig = {
  concern_categories: (Option & { concerns: Option[] })[];
  consult_modes: Option[];
  consents: (Option & { required: boolean })[];
  consent_policy_version: string;
  name_max_chars: number;
  /** Short-intake backends only (FRONTEND_API.md, 11 Dec 2026); older ones leave it out. */
  ask_name_for_categories?: string[];
};

/** Categories that get the optional name question. Older backends don't send the list: the
 *  documented rule then applies (fat loss only). */
export const asksName = (config: IntakeConfig | null, category: string) =>
  (config?.ask_name_for_categories ?? ["fat_loss"]).includes(category);

export type ConsultOptions = {
  instant_available: boolean;
  instant_unavailable_reason: string | null;
  instant_sla_minutes: number;
  days: { date: string; label: string; times: string[] }[];
  default_mode: "phone" | "video";
  price_paise: number;
};

export type CheckoutOrder = {
  payment_id: string;
  order_id: string;
  key_id: string;
  amount_paise: number;
  currency: string;
  name: string;
  description: string;
  prefill: { contact?: string; name?: string };
};

export const rupees = (paise: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(paise / 100);

/** "+919876543210" → "+91 98765 43210" */
export const prettyPhone = (e164: string) => {
  const d = e164.replace(/\D/g, "").slice(-10);
  return d.length === 10 ? `+91 ${d.slice(0, 5)} ${d.slice(5)}` : e164;
};

const IST = "Asia/Kolkata";
export const istTime = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: IST, hour: "numeric", minute: "2-digit", hour12: true })
    .format(new Date(iso)).replace(/\s?(am|pm)$/i, (m) => " " + m.trim().toUpperCase());
export const istDay = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: IST, weekday: "short", day: "numeric", month: "short" }).format(new Date(iso));
