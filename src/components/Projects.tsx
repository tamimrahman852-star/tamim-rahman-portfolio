"use client";
import Link from "next/link";
import { useState } from "react";
import { useData, projectHref } from "@/lib/data";
import type { ProjectFilter } from "@/content/types";
import { track } from "@/lib/analytics";
import { useApp } from "@/lib/i18n";
import { SectionHead } from "./Sections";

const filters: ("All" | ProjectFilter)[] = ["All", "Websites", "Web Applications", "Mobile Apps", "Telegram Bots", "Automation", "Games", "Experiments"];

export function Cover({ title, category, image }: { title: string; category: string; image?: string }) {
  if (image) /* eslint-disable-next-line @next/next/no-img-element */ return <img src={image} alt={`${title} screenshot`} loading="lazy" className="h-40 w-full rounded-xl border border-line object-cover object-top" />;
  return (
    <div className="relative grid h-40 place-items-center overflow-hidden rounded-xl border border-line" style={{ background: "linear-gradient(135deg, rgb(var(--raised)), rgb(var(--surface)))" }} role="img" aria-label={`${title} project cover (screenshot not available yet)`}>
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
      <div className="relative text-center"><p className="text-2xl font-semibold">{title}</p><p className="mt-1 text-xs text-muted">{category}</p></div>
    </div>
  );
}

export function Projects() {
  const { t } = useApp();
  const { projects } = useData();
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const list = projects.filter((p) => f === "All" || (p.filters ?? []).includes(f));
  return (
    <section id="projects" className="section border-t border-line"><div className="container-x">
      <SectionHead title={t("projectsT")} sub="Real projects with honest statuses. Nothing planned is presented as finished." />
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((x) => <button key={x} onClick={() => setF(x)} aria-pressed={f === x} className={`chip !min-h-[40px] !px-4 text-sm ${f === x ? "!border-blue !text-ink" : "hover:text-ink"}`}>{x === "All" ? "All projects" : x}</button>)}
      </div>
      {list.length === 0 ? <p className="card p-8 text-muted">No projects in this category yet.</p> : (
        <ul className="grid gap-5 md:grid-cols-2">
          {list.map((p) => (
            <li key={p.slug} className="card flex flex-col p-4">
              <Cover title={p.title} category={p.category} image={p.screenshots?.[0]} />
              <div className="flex flex-1 flex-col p-2 pt-4">
                <div className="flex items-center justify-between gap-3"><h3 className="text-lg font-medium">{p.title}</h3><span className="chip">{p.status}</span></div>
                <p className="mt-2 text-sm text-muted leading-relaxed">{p.description}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">{(p.tech ?? []).map((x) => <li key={x} className="chip">{x}</li>)}</ul>
                <div className="mt-5 flex flex-wrap gap-2 pt-1">
                  <Link href={projectHref(p.slug)} onClick={() => track("case_study_opened", { project: p.slug })} className="btn-primary !min-h-[40px]">{t("viewCase")}</Link>
                  {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !min-h-[40px]">Live demo</a>}
                  {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !min-h-[40px]">GitHub</a>}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div></section>
  );
}
