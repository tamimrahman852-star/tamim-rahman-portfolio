import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/content/posts";
import { readingTime } from "@/lib/utils";

const pub = posts.filter((p) => p.published);
export const dynamicParams = false;
export function generateStaticParams() { return pub.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = pub.find((x) => x.slug === params.slug); if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}/` }, openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.date } };
}
export default function Post({ params }: { params: { slug: string } }) {
  const p = pub.find((x) => x.slug === params.slug); if (!p) notFound();
  const related = pub.filter((x) => x.slug !== p.slug && (x.category === p.category || x.tags.some((t) => p.tags.includes(t)))).slice(0, 3);
  return (
    <article className="container-x max-w-3xl pt-28 pb-20 sm:pt-36">
      <Link href="/blog/" className="text-sm text-muted hover:text-ink">← Knowledge center</Link>
      <h1 className="h-section mt-4 !text-4xl">{p.title}</h1>
      <p className="mt-3 text-sm text-muted">{p.date} · {readingTime(p.body)} min read · {p.category}</p>
      <div className="prose-x mt-8">{p.body.map((t, i) => <p key={i}>{t}</p>)}</div>
      <ul className="mt-6 flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className="chip">#{t}</li>)}</ul>
      {related.length > 0 && <section className="mt-12"><h2 className="mb-3 font-semibold">Related posts</h2><ul className="space-y-2">{related.map((r) => <li key={r.slug}><Link className="text-blue hover:underline" href={`/blog/${r.slug}/`}>{r.title}</Link></li>)}</ul></section>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, datePublished: p.date, author: { "@type": "Person", name: "Tamim Rahman" } }) }} />
    </article>
  );
}
