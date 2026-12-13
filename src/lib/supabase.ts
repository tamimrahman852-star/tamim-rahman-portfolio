// Public Supabase settings. The anon key is public by design: Row Level Security (see supabase/schema.sql) protects the data.
export const sb = { url: (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/$/, ""), key: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "" };
export const sbEnabled = !!(sb.url && sb.key);
export function sbRest(path: string, init: RequestInit = {}) {
  return fetch(`${sb.url}/rest/v1/${path}`, { ...init, headers: { apikey: sb.key, ...(sb.key.startsWith("eyJ") ? { Authorization: `Bearer ${sb.key}` } : {}), "Content-Type": "application/json", ...(init.headers || {}) } });
}
