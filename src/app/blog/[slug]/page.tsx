import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { posts } from "@/content/posts";
import { PostView } from "@/components/PostView";

const pub = posts.filter((p) => p.published);
export const dynamicParams = false;
export function generateStaticParams() { return pub.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = pub.find((x) => x.slug === params.slug); if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}/` }, openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.date } };
}
export default function Post({ params }: { params: { slug: string } }) {
  const p = pub.find((x) => x.slug === params.slug); if (!p) notFound();
  return (<><PostView slug={p.slug} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, datePublished: p.date, author: { "@type": "Person", name: "Tamim Rahman" } }) }} /></>);
}
