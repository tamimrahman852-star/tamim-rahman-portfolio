import type { Metadata } from "next";
import { BlogList } from "@/components/BlogList";
export const metadata: Metadata = { title: "Knowledge center", description: "Development tutorials, technology insights and project updates from Tamim Rahman.", alternates: { canonical: "/blog/" } };
export default function Blog() {
  return (<div className="container-x pt-28 pb-20 sm:pt-36"><h1 className="h-section mb-3">Knowledge center</h1><p className="lead mb-10">Tutorials, technology notes and project updates.</p><BlogList /></div>);
}
