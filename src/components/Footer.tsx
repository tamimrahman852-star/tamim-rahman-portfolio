"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useApp } from "@/lib/i18n";
import { site } from "@/content/site";
import { useData } from "@/lib/data";

export function Footer() {
  const { t } = useApp();
  const { settings } = useData();
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 700); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <>
      <footer className="border-t border-line py-10">
        <div className="container-x flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="text-sm text-muted">
            <p>Developed with <span aria-label="love">❤️</span> by <Link href="/" className="text-ink underline underline-offset-4">{site.name}</Link></p>
            <p className="mt-1">Independent Developer | {site.location}</p>
            <p className="mt-1">© 2026 All Rights Reserved</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            <Link href="/privacy/" className="hover:text-ink">{t("privacy")}</Link>
            <Link href="/terms/" className="hover:text-ink">{t("terms")}</Link>
            {settings.social.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink">{s.label}</a>)}
          </nav>
        </div>
      </footer>
      {show && <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="btn-ghost glass fixed bottom-5 right-5 z-40 !px-3" aria-label={t("backTop")}>↑</button>}
    </>
  );
}
