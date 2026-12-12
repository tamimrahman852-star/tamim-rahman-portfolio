"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useData, postHref } from "@/lib/data";
import { readingTime } from "@/lib/utils";

export function BlogList() {
  const { posts } = useData();
  const pub = useMemo(() => posts.filter((p) => p.published).sort((a, b) => b.date.localeCompare(a.date)), [posts]);
  const cats = ["All", ...Array.from(new Set(pub.map((p) => p.category)))];
  const tags = Array.from(new Set(pub.flatMap((p) => p.tags ?? [])));
  const [c, setC] = useState("All"); const [tag, setTag] = useState(""); const [q, setQ] = useState("");
  const list = pub.filter((p) => (c === "All" || p.category === c) && (!tag || (p.tags ?? []).includes(tag)) && (p.title + p.excerpt + (p.tags ?? []).join(" ")).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <label className="sr-only" htmlFor="bq">Search articles</label>
      <input id="bq" className="input mb-4 max-w-md" placeholder="Search articles" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Categories">{cats.map((x) => <button key={x} aria-pressed={c === x} onClick={() => setC(x)} className={`chip !min-h-[38px] !px-4 ${c === x ? "!border-blue !text-ink" : ""}`}>{x}</button>)}</div>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Tags">{tags.map((x) => <button key={x} aria-pressed={tag === x} onClick={() => setTag(tag === x ? "" : x)} className={`chip ${tag === x ? "!border-violet !text-ink" : ""}`}>#{x}</button>)}</div>
      {list.length === 0 ? <p className="card p-8 text-muted">{pub.length === 0 ? "No articles have been published yet." : "No articles match your filters."}</p> : (
        <ul className="grid gap-4 md:grid-cols-2">{list.map((p) => (
          <li key={p.slug}><Link href={postHref(p.slug)} className="card block h-full p-6 hover:border-blue">
            <span className="chip">{p.category}</span><h2 className="mt-3 text-lg font-medium">{p.title}</h2><p className="mt-2 text-sm text-muted">{p.excerpt}</p>
            <p className="mt-4 text-xs text-muted">{p.date} · {readingTime(p.body)} min read</p></Link></li>
        ))}</ul>
      )}
    </>
  );
}
