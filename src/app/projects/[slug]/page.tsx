import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { CaseStudyView } from "@/components/CaseStudyView";

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projects.find((x) => x.slug === params.slug); if (!p) return {};
  return { title: `${p.title} case study`, description: p.description, alternates: { canonical: `/projects/${p.slug}/` }, openGraph: { title: `${p.title} | Case study`, description: p.description } };
}
export default function CaseStudy({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug); if (!p) notFound();
  return (<><CaseStudyView slug={p.slug} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CreativeWork", name: p.title, description: p.description, author: { "@type": "Person", name: "Tamim Rahman" } }) }} /></>);
}
