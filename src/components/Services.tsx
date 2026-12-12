"use client";
import { useEffect, useState } from "react";
import type { Service } from "@/content/types";
import { site } from "@/content/site";
import { useApp, type Key } from "@/lib/i18n";
import { useData } from "@/lib/data";
import { track } from "@/lib/analytics";
import { fmtBDT, fmtUSD, prefill } from "@/lib/utils";
import { SectionHead } from "./Sections";

const groups = ["All", "Web", "Mobile & Bots", "Data & AI", "Design & Growth", "Support"] as const;
const tone = { available: "text-ok border-ok/40", limited: "text-warn border-warn/40", soon: "text-muted" } as const;

function Price({ s }: { s: Service }) {
  const { t } = useApp(); const { settings } = useData();
  return s.priceBDT ? <span>{t("from")} {fmtBDT(s.priceBDT)} <span className="text-xs text-muted">({fmtUSD(s.priceBDT, settings.usdPerBdt)})</span></span> : <span>{t("quoteOnRequest")}</span>;
}

function Modal({ s, onClose }: { s: Service; onClose: () => void }) {
  const { t } = useApp();
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); document.body.style.overflow = "hidden"; return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; }; }, [onClose]);
  const L = ({ h, items }: { h: string; items: string[] }) => <div><h4 className="mb-2 text-sm font-medium">{h}</h4><ul className="space-y-1.5 text-sm text-muted">{items.map((i) => <li key={i}>– {i}</li>)}</ul></div>;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="svc-title" className="fixed inset-0 z-[80] grid place-items-end bg-bg/70 backdrop-blur-sm sm:place-items-center sm:p-6" onClick={onClose}>
      <div className="card max-h-[92vh] w-full max-w-2xl overflow-auto p-6 shadow-2xl sm:p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div><span className={`chip ${tone[s.availability]}`}>{t(s.availability as Key)}</span><h3 id="svc-title" className="mt-3 text-2xl font-semibold">{s.title}</h3></div>
          <button onClick={onClose} className="btn-ghost !px-3" aria-label="Close">✕</button>
        </div>
        <p className="mt-3 text-muted leading-relaxed">{s.description}</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2"><L h={t("features")} items={s.features} /><L h={t("deliverables")} items={s.deliverables} /><L h={t("tech")} items={s.tech} />
          <div><h4 className="mb-2 text-sm font-medium">{t("timeline")}</h4><p className="text-sm text-muted">{s.timeline}</p><h4 className="mb-2 mt-4 text-sm font-medium">Price</h4><p className="text-sm text-muted"><Price s={s} /></p></div></div>
        {s.availability === "soon" && <p className="mt-5 text-sm text-warn">This service is not open yet. You can still ask to be told when it is.</p>}
        <button className="btn-primary mt-7 w-full sm:w-auto" onClick={() => { track("quote_requested", { service: s.id }); onClose(); setTimeout(() => prefill({ projectType: s.title, message: `Hello Tamim, I'd like a quote for: ${s.title}.\n` }), 50); }}>{t("requestQuote")}</button>
        <p className="mt-3 text-xs text-muted">{site.usdRateNote}</p>
      </div>
    </div>
  );
}

export function Services() {
  const { t } = useApp();
  const { services } = useData();
  const [g, setG] = useState<(typeof groups)[number]>("All");
  const [open, setOpen] = useState<Service | null>(null);
  const list = services.filter((s) => g === "All" || s.group === g);
  return (
    <section id="services" className="section border-t border-line"><div className="container-x">
      <SectionHead title={t("servicesT")} sub="Each service shows whether I can take it on right now." />
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter services">
        {groups.map((x) => <button key={x} onClick={() => setG(x)} aria-pressed={g === x} className={`chip !min-h-[40px] !px-4 text-sm ${g === x ? "!border-blue !text-ink" : "hover:text-ink"}`}>{x === "All" ? t("all") : x}</button>)}
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => (
          <li key={s.id}><button onClick={() => { setOpen(s); track("service_opened", { service: s.id }); }} className="card h-full w-full p-5 text-left transition-colors hover:border-blue">
            <span className={`chip ${tone[s.availability]}`}>{t(s.availability as Key)}</span>
            <h3 className="mt-3 font-medium">{s.title}</h3><p className="mt-2 text-sm text-muted leading-relaxed">{s.description}</p>
            <p className="mt-4 text-xs text-muted">{s.timeline} · <Price s={s} /></p>
          </button></li>
        ))}
      </ul>
      {open && <Modal s={open} onClose={() => setOpen(null)} />}
    </div></section>
  );
}
