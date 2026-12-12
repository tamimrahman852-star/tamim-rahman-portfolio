import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { Cover } from "@/components/Projects";

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projects.find((x) => x.slug === params.slug); if (!p) return {};
  return { title: `${p.title} case study`, description: p.description, alternates: { canonical: `/projects/${p.slug}/` }, openGraph: { title: `${p.title} | Case study`, description: p.description } };
}
const H = ({ children }: { children: React.ReactNode }) => <h2 className="mt-12 mb-3 text-xl font-semibold">{children}</h2>;
const List = ({ items }: { items: string[] }) => <ul className="space-y-2 text-muted">{items.map((i) => <li key={i}>– {i}</li>)}</ul>;

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug); if (!p) notFound();
  return (
    <article className="container-x max-w-3xl pt-28 pb-20 sm:pt-36">
      <Link href="/#projects" className="text-sm text-muted hover:text-ink">← All projects</Link>
      <h1 className="h-section mt-4 !text-4xl sm:!text-5xl">{p.title}</h1>
      <p className="mt-3 flex flex-wrap items-center gap-2 text-muted">{p.category} <span className="chip">{p.status}</span></p>
      <div className="mt-6"><Cover title={p.title} category={p.category} /><p className="mt-2 text-xs text-muted">Screenshots will be added when the project has a presentable build.</p></div>
      <div className="mt-6 flex flex-wrap gap-2">
        {p.liveUrl && <a className="btn-primary" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Live demo</a>}
        {p.githubUrl && <a className="btn-ghost" href={p.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>}
      </div>
      <H>Overview</H><p className="text-muted leading-relaxed">{p.overview}</p>
      <H>Problem</H><p className="text-muted leading-relaxed">{p.problem}</p>
      <H>Proposed solution</H><p className="text-muted leading-relaxed">{p.solution}</p>
      <H>Features</H>
      <ul className="space-y-2">{p.features.map((f) => <li key={f.text} className="flex items-center justify-between gap-3 border-b border-line pb-2 text-muted"><span>{f.text}</span><span className={`chip ${f.done ? "!border-ok/40 !text-ok" : ""}`}>{f.done ? "Done" : "Planned"}</span></li>)}</ul>
      <H>Architecture</H><List items={p.architecture} />
      <H>Technology stack</H><ul className="flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
      <H>Development challenges</H><List items={p.challenges} />
      <H>Current status</H><p className="text-muted leading-relaxed">{p.currentStatus}</p>
      <H>Future roadmap</H><List items={p.roadmap} />
      <div className="card mt-14 flex flex-col items-start gap-3 p-6"><p className="font-medium">Want something like this built?</p><Link href="/#contact" className="btn-primary">Discuss your project</Link></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CreativeWork", name: p.title, description: p.description, author: { "@type": "Person", name: "Tamim Rahman" } }) }} />
    </article>
  );
}
