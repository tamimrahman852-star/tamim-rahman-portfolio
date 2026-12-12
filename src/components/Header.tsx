"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useApp, type Key } from "@/lib/i18n";
import { site } from "@/content/site";
import { Search } from "./Search";

const nav: [string, Key][] = [["/#about", "about"], ["/#skills", "skills"], ["/#services", "services"], ["/#projects", "projects"], ["/#pricing", "pricing"], ["/blog/", "blog"], ["/#contact", "contact"]];

export function Header() {
  const { t, lang, setLang, theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setQ(true); } if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">Skip to content</a>
      <header className="glass fixed inset-x-0 top-0 z-50 border-b border-line">
        <div className="container-x flex h-16 items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 font-semibold" aria-label={`${site.name} home`}>
            <span className="grid h-8 w-8 place-items-center rounded-lg text-sm text-white" style={{ background: "linear-gradient(135deg, rgb(var(--blue)), rgb(var(--violet)))" }}>TR</span>
            <span className="hidden sm:inline">{site.name}</span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.map(([h, k]) => <Link key={h} href={h} className="rounded-lg px-3 py-2 text-sm text-muted hover:text-ink">{t(k)}</Link>)}
          </nav>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setQ(true)} className="btn-ghost !px-3" aria-label={t("search")} title="Ctrl/Cmd + K">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </button>
            <button onClick={() => setLang(lang === "en" ? "bn" : "en")} className="btn-ghost !px-3" aria-label="Switch language">{lang === "en" ? "বাং" : "EN"}</button>
            <button onClick={toggleTheme} className="btn-ghost !px-3" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? "☀" : "☾"}</button>
            <button onClick={() => setOpen(!open)} className="btn-ghost !px-3 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label="Menu">{open ? "✕" : "☰"}</button>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-surface lg:hidden">
            <div className="container-x grid gap-1 py-3">
              {nav.map(([h, k]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-base hover:bg-raised">{t(k)}</Link>)}
              <Link href="/#contact" onClick={() => setOpen(false)} className="btn-primary mt-2">{t("hireMe")}</Link>
            </div>
          </nav>
        )}
      </header>
      <Search open={q} onClose={() => setQ(false)} />
    </>
  );
}
