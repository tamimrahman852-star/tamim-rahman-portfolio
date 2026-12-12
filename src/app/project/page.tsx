import type { Metadata } from "next";
import { CaseStudyView } from "@/components/CaseStudyView";
export const metadata: Metadata = { title: "Project case study", robots: { index: false } };
export default function Page() { return <CaseStudyView />; }
