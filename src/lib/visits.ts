/** Visitors Vercel Analytics had recorded in the 30 days before the counter existed (to December 26, 2026). */
const BEFORE = 53;

/** Previews and local runs keep their own count, so trying the site out never changes the real one. */
const KEY = `visits:${process.env.VERCEL_ENV ?? "local"}`;

/** Reads the total, or adds one and returns the new total. Null when the database is not connected or does not answer. */
export async function visits(action: "get" | "incr"): Promise<number | null> {
  const { KV_REST_API_URL: url, KV_REST_API_TOKEN: token } = process.env;
  if (!url || !token) return null;
  try {
    const res = await fetch(`${url}/${action}/${KEY}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const { result } = await res.json();
    return BEFORE + Number(result ?? 0);
  } catch {
    return null;
  }
}
