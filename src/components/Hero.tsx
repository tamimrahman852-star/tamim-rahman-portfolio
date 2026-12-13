"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useApp } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import { site } from "@/content/site";
import { useData, projectHref } from "@/lib/data";

function Typed({ words }: { words: string[] }) {
  const [i, setI] = useState(0); const [n, setN] = useState(0); const [del, setDel] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(words[0].length); return; }
    const w = words[i]; let d = del ? 35 : 75;
    if (!del && n === w.length) d = 1500;
    const id = setTimeout(() => {
      if (!del && n === w.length) setDel(true);
      else if (del && n === 0) { setDel(false); setI((i + 1) % words.length); }
      else setN(n + (del ? -1 : 1));
    }, d);
    return () => clearTimeout(id);
  }, [n, del, i, words]);
  return <span className="caret text-blue" aria-live="off">{words[i].slice(0, n)}</span>;
}

const dot: Record<string, string> = { "In Development": "bg-warn", "Prototype / Development": "bg-warn", Planned: "bg-muted", Live: "bg-ok" };

export function Hero() {
  const { t } = useApp();
  const { projects, settings } = useData();
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36 pb-16 sm:pb-24">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="orb pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full opacity-25 blur-3xl" style={{ background: "rgb(var(--violet))" }} aria-hidden />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div className="hero-in">
          {settings.availability ? <span className="chip mb-5"><span className="mr-2 h-2 w-2 rounded-full bg-ok" />{settings.availability}</span> : <span className="chip mb-5">{site.name} · {site.location}</span>}
          <h1 className="h-display">{t("headline")}</h1>
          <p className="mt-6 text-xl text-ink/90">I build <Typed words={site.roles} /></p>
          <p className="lead mt-4">{t("sub")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#contact" className="btn-primary" onClick={() => track("cta_hire_me", { place: "hero" })}>{t("hireMe")}</Link>
            <Link href="/#projects" className="btn-ghost" onClick={() => track("cta_explore_projects")}>{t("exploreProjects")}</Link>
            <a href={settings.upwork} target="_blank" rel="noopener noreferrer" className="btn-ghost" onClick={() => track("click_upwork", { place: "hero" })}>Hire on Upwork</a>
            {settings.cvUrl && <a href={settings.cvUrl} className="btn-ghost" download>{t("downloadCv")}</a>}
          </div>
        </div>
        <aside className="card glass p-5 sm:p-6" aria-label={t("buildBoard")}>
          <div className="flex items-center gap-4">
            {settings.profileImage ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={settings.profileImage} alt="Portrait of Tamim Rahman" width={80} height={80} className="h-20 w-20 shrink-0 rounded-2xl object-cover object-top" /> : <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl text-xl font-semibold text-white" style={{ background: "linear-gradient(135deg, rgb(var(--blue)), rgb(var(--violet)))" }} role="img" aria-label="Profile image placeholder for Tamim Rahman">TR</div>}
            <div><p className="font-medium">{site.name}</p><p className="text-sm text-muted">{site.location}</p></div>
          </div>
          <h2 className="mt-6 text-sm font-medium text-muted">{t("buildBoard")}</h2>
          <ul className="mt-3 divide-y divide-line">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={projectHref(p.slug)} className="flex items-center justify-between gap-3 py-3 hover:text-blue">
                  <span className="font-medium">{p.title}</span>
                  <span className="flex items-center gap-2 text-xs text-muted"><span className={`h-2 w-2 rounded-full ${dot[p.status] ?? "bg-muted"}`} />{p.status}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">{t("statusNote")}</p>
        </aside>
      </div>
    </section>
  );
}
