import type { Metadata } from "next";
import { PostView } from "@/components/PostView";
export const metadata: Metadata = { title: "Article", robots: { index: false } };
export default function Page() { return <PostView />; }
