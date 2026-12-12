import type { Post } from "./types";
// Only posts with published: true appear on the site. Replace this starter post with your own writing.
export const posts: Post[] = [
  {
    slug: "how-this-portfolio-is-built", title: "How this portfolio is built", category: "Project updates",
    tags: ["Next.js", "Tailwind CSS", "Capacitor"], date: "2026-12-13", published: true,
    excerpt: "A short tour of the stack and content setup behind this site.",
    body: [
      "This portfolio is a static Next.js site written in TypeScript and styled with Tailwind CSS. Because it is static, it can be hosted almost anywhere and loads quickly.",
      "All text, services, projects, FAQs and posts live in files inside the content folder, so updating the site means editing data rather than components.",
      "The same build is wrapped with Capacitor to produce an Android app. The project statuses you see here are written honestly: planned or in-development work is labelled that way.",
    ],
  },
];
