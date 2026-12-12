"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useData } from "@/lib/data";
import { Cover } from "./Projects";
import { track } from "@/lib/analytics";

const H = ({ children }: { children: React.ReactNode }) => <h2 className="mt-12 mb-3 text-xl font-semibold">{children}</h2>;
const List = ({ items }: { items: string[] }) => <ul className="space-y-2 text-muted">{items.map((i) => <li key={i}>– {i}</li>)}</ul>;

export function CaseStudyView({ slug: fixed }: { slug?: string }) {
  const { projects } = useData();
  const [slug, setSlug] = useState(fixed ?? "");
  useEffect(() => { if (!fixed) setSlug(new URLSearchParams(location.search).get("slug") ?? ""); }, [fixed]);
  useEffect(() => { if (slug) track("case_study_view", { project: slug }); }, [slug]);
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <div className="container-x max-w-3xl pt-28 pb-20 sm:pt-36"><p className="card p-8 text-muted">{slug ? "This project was not found." : "Loading..."}</p><Link href="/#projects" className="btn-ghost mt-6">All projects</Link></div>;
  return (
    <article className="container-x max-w-3xl pt-28 pb-20 sm:pt-36">
      <Link href="/#projects" className="text-sm text-muted hover:text-ink">← All projects</Link>
      <h1 className="h-section mt-4 !text-4xl sm:!text-5xl">{p.title}</h1>
      <p className="mt-3 flex flex-wrap items-center gap-2 text-muted">{p.category} <span className="chip">{p.status}</span></p>
      <div className="mt-6"><Cover title={p.title} category={p.category} image={p.screenshots?.[0]} />{!p.screenshots?.length && <p className="mt-2 text-xs text-muted">Screenshots will be added when the project has a presentable build.</p>}</div>
      {p.screenshots?.length > 1 && <div className="mt-4 grid gap-3 sm:grid-cols-2">{p.screenshots.slice(1).map((s, i) => /* eslint-disable-next-line @next/next/no-img-element */ <img key={s} src={s} alt={`${p.title} screenshot ${i + 2}`} loading="lazy" className="w-full rounded-xl border border-line" />)}</div>}
      <div className="mt-6 flex flex-wrap gap-2">
        {p.liveUrl && <a className="btn-primary" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Live demo</a>}
        {p.githubUrl && <a className="btn-ghost" href={p.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>}
      </div>
      <H>Overview</H><p className="text-muted leading-relaxed">{p.overview}</p>
      <H>Problem</H><p className="text-muted leading-relaxed">{p.problem}</p>
      <H>Proposed solution</H><p className="text-muted leading-relaxed">{p.solution}</p>
      <H>Features</H>
      <ul className="space-y-2">{(p.features ?? []).map((f) => <li key={f.text} className="flex items-center justify-between gap-3 border-b border-line pb-2 text-muted"><span>{f.text}</span><span className={`chip ${f.done ? "!border-ok/40 !text-ok" : ""}`}>{f.done ? "Done" : "Planned"}</span></li>)}</ul>
      <H>Architecture</H><List items={p.architecture ?? []} />
      <H>Technology stack</H><ul className="flex flex-wrap gap-2">{(p.tech ?? []).map((t) => <li key={t} className="chip">{t}</li>)}</ul>
      <H>Development challenges</H><List items={p.challenges ?? []} />
      <H>Current status</H><p className="text-muted leading-relaxed">{p.currentStatus}</p>
      <H>Future roadmap</H><List items={p.roadmap ?? []} />
      <div className="card mt-14 flex flex-col items-start gap-3 p-6"><p className="font-medium">Want something like this built?</p><Link href="/#contact" className="btn-primary">Discuss your project</Link></div>
    </article>
  );
}
