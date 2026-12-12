export type Field = { key: string; label: string; type: "text" | "textarea" | "number" | "select" | "lines" | "bool" | "image" | "images" | "tasks" | "links"; options?: string[]; help?: string };
export interface Collection { key: string; label: string; single?: boolean; idKey?: string; titleKey: string; fields: Field[]; blank: Record<string, unknown> }

const avail = ["available", "limited", "soon"];
export const collections: Collection[] = [
  { key: "projects", label: "Projects", idKey: "slug", titleKey: "title", blank: { slug: "", title: "", category: "", filters: [], description: "", status: "In Development", tech: [], overview: "", problem: "", solution: "", features: [], architecture: [], challenges: [], currentStatus: "", roadmap: [], screenshots: [] },
    fields: [
      { key: "slug", label: "URL slug (lowercase-with-dashes)", type: "text" }, { key: "title", label: "Title", type: "text" }, { key: "category", label: "Category", type: "text" },
      { key: "filters", label: "Filter groups (one per line: Websites, Web Applications, Mobile Apps, Telegram Bots, Automation, Games, Experiments)", type: "lines" },
      { key: "description", label: "Short description", type: "textarea" }, { key: "status", label: "Status (be honest)", type: "select", options: ["Planned", "In Development", "Prototype / Development", "Live"] },
      { key: "tech", label: "Technologies (one per line)", type: "lines" }, { key: "liveUrl", label: "Live demo URL (only if real)", type: "text" }, { key: "githubUrl", label: "GitHub URL (only if public)", type: "text" },
      { key: "screenshots", label: "Screenshots", type: "images" }, { key: "overview", label: "Overview", type: "textarea" }, { key: "problem", label: "Problem", type: "textarea" }, { key: "solution", label: "Proposed solution", type: "textarea" },
      { key: "features", label: "Features (one per line; start with [x] when finished, [ ] when planned)", type: "tasks" },
      { key: "architecture", label: "Architecture (one per line)", type: "lines" }, { key: "challenges", label: "Challenges (one per line)", type: "lines" },
      { key: "currentStatus", label: "Current status", type: "textarea" }, { key: "roadmap", label: "Roadmap (one per line)", type: "lines" },
    ] },
  { key: "services", label: "Services", idKey: "id", titleKey: "title", blank: { id: "", title: "", group: "Web", description: "", features: [], deliverables: [], tech: [], timeline: "", priceBDT: null, availability: "available" },
    fields: [
      { key: "id", label: "ID (lowercase-with-dashes)", type: "text" }, { key: "title", label: "Title", type: "text" }, { key: "group", label: "Group", type: "select", options: ["Web", "Mobile & Bots", "Data & AI", "Design & Growth", "Support"] },
      { key: "description", label: "Description", type: "textarea" }, { key: "features", label: "Features (one per line)", type: "lines" }, { key: "deliverables", label: "Deliverables (one per line)", type: "lines" },
      { key: "tech", label: "Technology options (one per line)", type: "lines" }, { key: "timeline", label: "Estimated timeline", type: "text" },
      { key: "priceBDT", label: "Starting price in BDT (empty = quote on request)", type: "number" }, { key: "availability", label: "Availability", type: "select", options: avail },
    ] },
  { key: "posts", label: "Blog posts", idKey: "slug", titleKey: "title", blank: { slug: "", title: "", excerpt: "", category: "", tags: [], date: new Date().toISOString().slice(0, 10), published: false, body: [] },
    fields: [
      { key: "slug", label: "URL slug", type: "text" }, { key: "title", label: "Title", type: "text" }, { key: "excerpt", label: "Excerpt", type: "textarea" }, { key: "category", label: "Category", type: "text" },
      { key: "tags", label: "Tags (one per line)", type: "lines" }, { key: "date", label: "Date (YYYY-MM-DD)", type: "text" }, { key: "published", label: "Published (visible on the site)", type: "bool" }, { key: "body", label: "Article body (one paragraph per line)", type: "lines" },
    ] },
  { key: "faqs", label: "FAQ", titleKey: "q", blank: { q: "", a: "" }, fields: [{ key: "q", label: "Question", type: "text" }, { key: "a", label: "Answer", type: "textarea" }] },
  { key: "packages", label: "Packages", idKey: "id", titleKey: "name", blank: { id: "", name: "", for: "", priceBDT: null, timeline: "", includes: [], revisions: "", maintenance: "", highlight: false },
    fields: [
      { key: "id", label: "ID", type: "text" }, { key: "name", label: "Name", type: "text" }, { key: "for", label: "Best for", type: "text" }, { key: "priceBDT", label: "Starting price in BDT (empty = quote on request)", type: "number" },
      { key: "timeline", label: "Timeline", type: "text" }, { key: "includes", label: "Includes (one per line)", type: "lines" }, { key: "revisions", label: "Revision policy", type: "text" }, { key: "maintenance", label: "Maintenance", type: "text" }, { key: "highlight", label: "Highlight as recommended", type: "bool" },
    ] },
  { key: "testimonials", label: "Testimonials", titleKey: "name", blank: { quote: "", name: "", role: "", published: false },
    fields: [{ key: "quote", label: "Review text (only real reviews, with permission)", type: "textarea" }, { key: "name", label: "Client name", type: "text" }, { key: "role", label: "Role / company", type: "text" }, { key: "published", label: "Show on the site", type: "bool" }] },
  { key: "settings", label: "Profile & contact", single: true, titleKey: "email", blank: {},
    fields: [
      { key: "profileImage", label: "Profile photo", type: "image" }, { key: "cvUrl", label: "CV file (upload a PDF; shows the Download CV button)", type: "image" },
      { key: "availability", label: "Availability badge text (empty hides it; only if true)", type: "text" }, { key: "email", label: "Public email", type: "text" }, { key: "whatsapp", label: "WhatsApp number with country code, digits only (e.g. 8801XXXXXXXXX)", type: "text" },
      { key: "upwork", label: "Upwork profile URL", type: "text" }, { key: "usdPerBdt", label: "USD per 1 BDT (your editable estimate, e.g. 0.0082)", type: "number" },
      { key: "social", label: "Social links (one per line: Label | URL)", type: "links" }, { key: "intro", label: "About: introduction", type: "textarea" }, { key: "philosophy", label: "About: philosophy", type: "textarea" },
      { key: "approach", label: "About: working approach", type: "textarea" }, { key: "goals", label: "About: career goals", type: "textarea" }, { key: "interests", label: "About: interests (one per line)", type: "lines" },
    ] },
];
