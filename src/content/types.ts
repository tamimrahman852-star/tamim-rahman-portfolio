export type Availability = "available" | "limited" | "soon";
export type ProjectStatus = "In Development" | "Prototype / Development" | "Planned" | "Live";
export type ProjectFilter = "Websites" | "Web Applications" | "Mobile Apps" | "Telegram Bots" | "Automation" | "Games" | "Experiments";

export interface Service {
  id: string; title: string; group: "Web" | "Mobile & Bots" | "Data & AI" | "Design & Growth" | "Support";
  description: string; features: string[]; deliverables: string[]; tech: string[];
  timeline: string; priceBDT: number | null; availability: Availability;
}
export interface Project {
  slug: string; title: string; category: string; filters: ProjectFilter[]; description: string;
  status: ProjectStatus; tech: string[]; liveUrl?: string; githubUrl?: string;
  overview: string; problem: string; solution: string; features: { text: string; done: boolean }[];
  architecture: string[]; challenges: string[]; currentStatus: string; roadmap: string[];
  screenshots: string[];
}
export interface Post {
  slug: string; title: string; excerpt: string; category: string; tags: string[]; date: string;
  published: boolean; body: string[];
}
export interface Package {
  id: string; name: string; for: string; priceBDT: number | null; timeline: string;
  includes: string[]; revisions: string; maintenance: string; highlight?: boolean;
}
export interface Faq { q: string; a: string }
export interface Testimonial { quote: string; name: string; role: string; published: boolean }
export interface Settings {
  availability: string; email: string; whatsapp: string; cvUrl: string; profileImage: string; usdPerBdt: number; upwork: string;
  intro: string; philosophy: string; approach: string; goals: string; interests: string[]; social: { label: string; href: string }[];
}
