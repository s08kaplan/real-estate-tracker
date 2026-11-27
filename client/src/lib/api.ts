import type { Envelope } from "~/types";

export const API_URL: string = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public errors?: Record<string, string>,
  ) {
    super(message);
  }
}

type Options = { method?: "GET" | "POST" | "PATCH" | "DELETE"; body?: unknown };

export async function api<T>(path: string, { method = "GET", body }: Options = {}): Promise<Envelope<T>> {
  const isForm = body instanceof FormData;
  const res = await fetch(`${API_URL}/api${path}`, {
    method,
    credentials: "include", // sends the httpOnly session cookie
    headers: {
      "X-Requested-With": "fetch", // required by the API's CSRF check
      ...(body && !isForm ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });
  const json = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, json?.detail ?? "Request failed", json?.errors);
  return json as Envelope<T>;
}

export const assetUrl = (p: string) => (p.startsWith("http") ? p : `${API_URL}${p}`);

export function toQueryString(params: object) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== "") sp.set(k, String(v));
  return sp.toString();
}
