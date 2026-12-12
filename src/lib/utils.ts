import { site } from "@/content/site";
export const fmtBDT = (n: number) => "BDT " + n.toLocaleString("en-US");
export const fmtUSD = (bdt: number, rate = site.usdPerBdt) => "~USD " + Math.round(bdt * rate).toLocaleString("en-US");
export const readingTime = (parts: string[]) => Math.max(1, Math.ceil(parts.join(" ").split(/\s+/).length / 200));
export const waLink = (msg: string, number = site.contact.whatsapp) => (number ? `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}` : "");
export const mailLink = (subject: string, body = "", email = site.contact.email) => (email ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : "");
export type Prefill = { projectType?: string; message?: string };
export function prefill(detail: Prefill) {
  window.dispatchEvent(new CustomEvent("prefill", { detail }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}
