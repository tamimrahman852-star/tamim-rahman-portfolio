import { site } from "@/content/site";
export const fmtBDT = (n: number) => "BDT " + n.toLocaleString("en-US");
export const fmtUSD = (bdt: number) => "~USD " + Math.round(bdt * site.usdPerBdt).toLocaleString("en-US");
export const readingTime = (parts: string[]) => Math.max(1, Math.ceil(parts.join(" ").split(/\s+/).length / 200));
export const waLink = (msg: string) => (site.contact.whatsapp ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}` : "");
export const mailLink = (subject: string, body = "") => (site.contact.email ? `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : "");
export type Prefill = { projectType?: string; message?: string };
export function prefill(detail: Prefill) {
  window.dispatchEvent(new CustomEvent("prefill", { detail }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}
