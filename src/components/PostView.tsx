"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useData, postHref } from "@/lib/data";
import { readingTime } from "@/lib/utils";
import { track } from "@/lib/analytics";

export function PostView({ slug: fixed }: { slug?: string }) {
  const { posts } = useData();
  const [slug, setSlug] = useState(fixed ?? "");
  useEffect(() => { if (!fixed) setSlug(new URLSearchParams(location.search).get("slug") ?? ""); }, [fixed]);
  useEffect(() => { if (slug) track("post_view", { post: slug }); }, [slug]);
  const pub = posts.filter((x) => x.published);
  const p = pub.find((x) => x.slug === slug);
  if (!p) return <div className="container-x max-w-3xl pt-28 pb-20 sm:pt-36"><p className="card p-8 text-muted">{slug ? "This article was not found or is not published." : "Loading..."}</p><Link href="/blog/" className="btn-ghost mt-6">Knowledge center</Link></div>;
  const related = pub.filter((x) => x.slug !== p.slug && (x.category === p.category || (x.tags ?? []).some((t) => (p.tags ?? []).includes(t)))).slice(0, 3);
  return (
    <article className="container-x max-w-3xl pt-28 pb-20 sm:pt-36">
      <Link href="/blog/" className="text-sm text-muted hover:text-ink">← Knowledge center</Link>
      <h1 className="h-section mt-4 !text-4xl">{p.title}</h1>
      <p className="mt-3 text-sm text-muted">{p.date} · {readingTime(p.body ?? [])} min read · {p.category}</p>
      <div className="prose-x mt-8">{(p.body ?? []).map((t, i) => <p key={i}>{t}</p>)}</div>
      <ul className="mt-6 flex flex-wrap gap-2">{(p.tags ?? []).map((t) => <li key={t} className="chip">#{t}</li>)}</ul>
      {related.length > 0 && <section className="mt-12"><h2 className="mb-3 font-semibold">Related posts</h2><ul className="space-y-2">{related.map((r) => <li key={r.slug}><Link className="text-blue hover:underline" href={postHref(r.slug)}>{r.title}</Link></li>)}</ul></section>}
    </article>
  );
}
