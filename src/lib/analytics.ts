// First-party, cookie-free analytics stored in your own Supabase database. No-op until Supabase is configured.
import { sbEnabled, sbRest } from "./supabase";

function id(store: Storage, key: string) {
  let v = store.getItem(key);
  if (!v) { v = (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36)); store.setItem(key, v); }
  return v;
}
export function track(event: string, meta?: Record<string, string | number>) {
  try {
    if (!sbEnabled || typeof window === "undefined") return;
    if (localStorage.getItem("notrack") === "1" || navigator.doNotTrack === "1") return;
    const base = (process.env.NEXT_PUBLIC_BASE_PATH || "");
    let path = location.pathname; if (base && path.startsWith(base)) path = path.slice(base.length) || "/";
    if (path.startsWith("/admin")) return;
    let ref = ""; try { ref = document.referrer && new URL(document.referrer).host !== location.host ? document.referrer : ""; } catch {}
    const w = window.innerWidth;
    sbRest("visits", {
      method: "POST", keepalive: true, headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ visitor_id: id(localStorage, "vid"), session_id: id(sessionStorage, "sid"), event, path: path.slice(0, 200), referrer: ref.slice(0, 300) || null,
        device: w < 768 ? "mobile" : w < 1100 ? "tablet" : "desktop", lang: navigator.language?.slice(0, 20), tz: Intl.DateTimeFormat().resolvedOptions().timeZone?.slice(0, 60), meta: meta ?? null }),
    }).catch(() => {});
  } catch {}
}
