// Privacy-friendly event tracking (Umami). Does nothing unless NEXT_PUBLIC_UMAMI_WEBSITE_ID is set.
type Umami = { track: (name: string, data?: Record<string, string | number>) => void };
export function track(name: string, data?: Record<string, string | number>) {
  try { (window as unknown as { umami?: Umami }).umami?.track(name, data); } catch {}
}
