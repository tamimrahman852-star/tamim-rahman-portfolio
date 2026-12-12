import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { posts } from "@/content/posts";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const u = site.url.replace(/\/$/, "");
  return [
    { url: `${u}/` }, { url: `${u}/blog/` }, { url: `${u}/privacy/` }, { url: `${u}/terms/` },
    ...projects.map((p) => ({ url: `${u}/projects/${p.slug}/` })),
    ...posts.filter((p) => p.published).map((p) => ({ url: `${u}/blog/${p.slug}/`, lastModified: p.date })),
  ];
}
