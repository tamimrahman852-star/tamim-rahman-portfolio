"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useData, projectHref, postHref } from "@/lib/data";
import { useApp } from "@/lib/i18n";

interface Hit { type: string; title: string; text: string; href: string }

export function Search({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useApp();
  const { services, projects, posts, faqs } = useData();
  const index = useMemo<Hit[]>(() => [
    ...services.map((s) => ({ type: "Service", title: s.title, text: s.description + " " + (s.tech ?? []).join(" "), href: "/#services" })),
    ...projects.map((p) => ({ type: "Project", title: p.title, text: p.description + " " + (p.tech ?? []).join(" "), href: projectHref(p.slug) })),
    ...posts.filter((p) => p.published).map((p) => ({ type: "Article", title: p.title, text: p.excerpt + " " + (p.tags ?? []).join(" "), href: postHref(p.slug) })),
    ...faqs.map((f) => ({ type: "FAQ", title: f.q, text: f.a, href: "/#faq" })),
  ], [services, projects, posts, faqs]);
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (open) { setQ(""); setTimeout(() => ref.current?.focus(), 30); } }, [open]);
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [open, onClose]);
  const hits = useMemo(() => {
    const s = q.trim().toLowerCase(); if (!s) return [];
    return index.filter((h) => (h.title + " " + h.text).toLowerCase().includes(s)).slice(0, 10);
  }, [q, index]);
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={t("search")} className="fixed inset-0 z-[90] grid place-items-start bg-bg/70 p-4 pt-20 backdrop-blur-sm" onClick={onClose}>
      <div className="card mx-auto w-full max-w-xl p-3 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} className="input" placeholder="Search services, projects, articles, FAQ" aria-label={t("search")} />
        <ul className="mt-2 max-h-[55vh] overflow-auto">
          {q && hits.length === 0 && <li className="p-4 text-sm text-muted">{t("noResults")}</li>}
          {hits.map((h) => (
            <li key={h.type + h.title}>
              <Link href={h.href} onClick={onClose} className="flex items-center justify-between gap-3 rounded-lg p-3 hover:bg-raised">
                <span className="text-sm">{h.title}</span><span className="chip shrink-0">{h.type}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
