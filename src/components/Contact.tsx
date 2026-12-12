"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/i18n";
import { site } from "@/content/site";
import { track } from "@/lib/analytics";
import { useData } from "@/lib/data";
import { sbEnabled, sbRest } from "@/lib/supabase";
import { mailLink, waLink, type Prefill } from "@/lib/utils";
import { SectionHead } from "./Sections";

const types = ["Business website", "E-commerce", "Web application", "Android app", "Telegram bot / Mini App", "Automation / AI", "UI/UX design", "Other"];
const budgets = ["Not sure yet", "Under BDT 20,000", "BDT 20,000 - 60,000", "BDT 60,000 - 150,000", "Above BDT 150,000"];
type F = { name: string; email: string; whatsapp: string; company: string; projectType: string; budget: string; deadline: string; message: string; links: string; consent: boolean; website: string };
const empty: F = { name: "", email: "", whatsapp: "", company: "", projectType: types[0], budget: budgets[0], deadline: "", message: "", links: "", consent: false, website: "" };

export function Contact() {
  const { t } = useApp();
  const { settings } = useData();
  const [f, setF] = useState<F>(empty);
  const [err, setErr] = useState<Partial<Record<keyof F, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "ok" | "fail">("idle");
  const [copied, setCopied] = useState(false);
  const last = useRef(0);
  const hasBackend = !!(sbEnabled || site.contact.formEndpoint || site.contact.web3formsKey);
  const hasFallback = !!(settings.email || settings.whatsapp);

  useEffect(() => {
    const h = (e: Event) => { const d = (e as CustomEvent<Prefill>).detail; setF((p) => ({ ...p, message: d.message ?? p.message, projectType: types.includes(d.projectType ?? "") ? (d.projectType as string) : d.projectType ? "Other" : p.projectType })); };
    window.addEventListener("prefill", h); return () => window.removeEventListener("prefill", h);
  }, []);
  const set = <K extends keyof F>(k: K, v: F[K]) => setF((p) => ({ ...p, [k]: v }));

  const validate = () => {
    const e: Partial<Record<keyof F, string>> = {};
    if (f.name.trim().length < 2) e.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email address.";
    if (f.whatsapp && !/^[+\d][\d\s-]{6,18}$/.test(f.whatsapp)) e.whatsapp = "Use digits with country code, e.g. +8801XXXXXXXXX.";
    if (f.message.trim().length < 20) e.message = "Describe your project in at least 20 characters.";
    if (!f.consent) e.consent = "Please accept the privacy notice.";
    setErr(e); return Object.keys(e).length === 0;
  };
  const summary = () => `Name: ${f.name}\nEmail: ${f.email}\nWhatsApp: ${f.whatsapp}\nCompany: ${f.company}\nProject type: ${f.projectType}\nBudget: ${f.budget}\nDeadline: ${f.deadline}\nLinks: ${f.links}\n\n${f.message}`;

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (f.website) return; // honeypot: bots fill hidden field
    if (!validate()) return;
    if (Date.now() - last.current < 30000) { setState("fail"); return; }
    last.current = Date.now(); setState("sending");
    try {
      const payload = { _subject: `New project enquiry from ${f.name}`, _template: "table", _honey: "", name: f.name, email: f.email, whatsapp: f.whatsapp, company: f.company, project_type: f.projectType, budget: f.budget, deadline: f.deadline, message: f.message, reference_links: f.links };
      let res: Response;
      if (sbEnabled) res = await sbRest("messages", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ name: f.name.trim(), email: f.email.trim(), whatsapp: f.whatsapp.trim() || null, company: f.company.trim() || null, project_type: f.projectType, budget: f.budget, deadline: f.deadline || null, message: f.message.trim(), reference_links: f.links.trim() || null }) });
      else if (site.contact.formEndpoint) res = await fetch(site.contact.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
      else res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ access_key: site.contact.web3formsKey, subject: `New project enquiry from ${f.name}`, ...payload }) });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json().catch(() => ({} as { success?: string | boolean; message?: string }));
      if (data.success === false || data.success === "false" || /activat/i.test(String(data.message || ""))) throw new Error("backend not ready");
      setState("ok"); track("form_submitted", { type: f.projectType }); setF(empty);
    } catch { setState("fail"); track("form_failed"); }
  }
  const copyEmail = async () => { try { await navigator.clipboard.writeText(settings.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} };
  const Err = ({ k }: { k: keyof F }) => err[k] ? <p id={`${k}-e`} className="mt-1 text-xs text-warn" role="alert">{err[k]}</p> : null;
  const a = (k: keyof F) => ({ "aria-invalid": !!err[k], "aria-describedby": err[k] ? `${k}-e` : undefined });

  return (
    <section id="contact" className="section border-t border-line"><div className="container-x grid gap-10 lg:grid-cols-[1fr_1.5fr]">
      <div>
        <SectionHead title={t("contactT")} sub="Tell me what you want to build. I reply with questions or a rough estimate." />
        <div className="flex flex-col items-start gap-3">
          <a className="btn-primary" target="_blank" rel="noopener noreferrer" href={settings.upwork} onClick={() => track("click_upwork", { place: "contact" })}>Hire me on Upwork</a>
          {settings.whatsapp && <a className="btn-ghost" onClick={() => track("click_whatsapp")} target="_blank" rel="noopener noreferrer" href={waLink("Hello Tamim, I'd like to discuss a project.", settings.whatsapp)}>{t("whatsapp")}</a>}
          {settings.email && <><a className="btn-ghost" onClick={() => track("click_email")} href={mailLink("Project enquiry", "", settings.email)}>{t("emailMe")}: {settings.email}</a><button className="btn-ghost" onClick={copyEmail}>{copied ? t("copied") : t("copyEmail")}</button></>}
          {!hasFallback && <p className="card p-4 text-sm text-muted">Direct email and WhatsApp are not configured on this site yet. Use the form{hasBackend ? "" : " (once a form backend is configured)"} or message via <a className="underline" href={settings.social.find((s) => s.label.startsWith("Telegram"))?.href ?? settings.upwork} target="_blank" rel="noopener noreferrer">Telegram</a> or <a className="underline" href={settings.social.find((s) => s.label === "GitHub")?.href ?? settings.upwork} target="_blank" rel="noopener noreferrer">GitHub</a>.</p>}
        </div>
      </div>
      <form onSubmit={submit} noValidate className="card grid gap-4 p-5 sm:grid-cols-2 sm:p-7" aria-label="Project enquiry form">
        <div className="sm:col-span-1"><label className="label" htmlFor="name">Full name *</label><input id="name" className="input" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} {...a("name")} /><Err k="name" /></div>
        <div><label className="label" htmlFor="email">Email *</label><input id="email" type="email" className="input" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} {...a("email")} /><Err k="email" /></div>
        <div><label className="label" htmlFor="wa">WhatsApp number</label><input id="wa" type="tel" inputMode="tel" className="input" placeholder="+880..." value={f.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} {...a("whatsapp")} /><Err k="whatsapp" /></div>
        <div><label className="label" htmlFor="company">Company name</label><input id="company" className="input" autoComplete="organization" value={f.company} onChange={(e) => set("company", e.target.value)} /></div>
        <div><label className="label" htmlFor="ptype">Project type</label><select id="ptype" className="input" value={f.projectType} onChange={(e) => set("projectType", e.target.value)}>{!types.includes(f.projectType) && <option>{f.projectType}</option>}{types.map((x) => <option key={x}>{x}</option>)}</select></div>
        <div><label className="label" htmlFor="budget">Budget</label><select id="budget" className="input" value={f.budget} onChange={(e) => set("budget", e.target.value)}>{budgets.map((x) => <option key={x}>{x}</option>)}</select></div>
        <div><label className="label" htmlFor="deadline">Expected deadline</label><input id="deadline" type="date" className="input" value={f.deadline} onChange={(e) => set("deadline", e.target.value)} /></div>
        <div><label className="label" htmlFor="links">Reference links</label><input id="links" className="input" placeholder="Sites or designs you like" value={f.links} onChange={(e) => set("links", e.target.value)} /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="msg">Project description *</label><textarea id="msg" rows={5} className="input" value={f.message} onChange={(e) => set("message", e.target.value)} {...a("message")} /><Err k="message" /></div>
        <div className="hidden" aria-hidden><label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} /></label></div>
        <div className="sm:col-span-2"><label className="flex items-start gap-3 text-sm text-muted"><input type="checkbox" className="mt-1 h-4 w-4" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} {...a("consent")} /><span>I agree that my details are used to reply to this enquiry, as described in the <Link className="underline" href="/privacy/">privacy policy</Link>.</span></label><Err k="consent" /></div>
        <div className="sm:col-span-2">
          {hasBackend ? <button className="btn-primary w-full sm:w-auto" disabled={state === "sending"}>{state === "sending" ? t("sending") : t("send")}</button> : (
            <div className="rounded-xl border border-line bg-bg p-4 text-sm text-muted">
              <p>This form has no backend configured, so it cannot send messages by itself. Send your details by:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {settings.email ? <a className="btn-primary" href={mailLink(`Project enquiry from ${f.name || "website"}`, summary(), settings.email)} onClick={(e) => { if (!validate()) e.preventDefault(); }}>Send by email</a> : null}
                {settings.whatsapp ? <a className="btn-ghost" target="_blank" rel="noopener noreferrer" href={waLink(summary(), settings.whatsapp)} onClick={(e) => { if (!validate()) e.preventDefault(); }}>Send on WhatsApp</a> : null}
                {!hasFallback && <span>No email or WhatsApp is configured yet. See the README to enable the form.</span>}
              </div>
            </div>
          )}
          <div aria-live="polite" className="mt-3 text-sm">
            {state === "ok" && <p className="text-ok">Your message was sent. I will reply by email.</p>}
            {state === "fail" && <p className="text-warn">The message could not be sent. Wait a moment and try again{hasFallback ? ", or use email or WhatsApp" : ""}.</p>}
          </div>
        </div>
      </form>
    </div></section>
  );
}
