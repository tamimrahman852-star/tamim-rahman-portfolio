// Central, editable site configuration. Change content here, not inside components.
export const site = {
  name: "Tamim Rahman",
  title: "Independent Developer | Full-Stack Developer | Digital Solutions Creator",
  location: "Bangladesh",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://tamimrahman852-star.github.io/tamim-rahman-portfolio",
  description:
    "Tamim Rahman is an independent developer from Bangladesh building modern websites, web apps, Android apps, Telegram bots, automation systems and digital products.",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "tamimrahman852@gmail.com",
    whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801762324527").replace(/\D/g, ""),
    // Free backend: FormSubmit.co forwards submissions to this email (needs one-time activation, see README).
    formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "https://formsubmit.co/ajax/tamimrahman852@gmail.com",
    web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
    cvUrl: process.env.NEXT_PUBLIC_CV_URL || "",
  },
  social: [
    { label: "GitHub", href: "https://github.com/tamimrahman852-star" },
    { label: "Telegram (BoostGram bot)", href: "https://t.me/BoostGramPromotionBot" },
    { label: "Upwork", href: "https://www.upwork.com/freelancers/~0101d156995fce03d8" },
  ],
  upwork: "https://www.upwork.com/freelancers/~0101d156995fce03d8",
  analytics: { umamiId: process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || "", umamiSrc: process.env.NEXT_PUBLIC_UMAMI_SRC || "https://cloud.umami.is/script.js" },
  // Set to a label such as "Open to new projects" ONLY when it is accurate. Empty hides the badge.
  availability: "",
  // Editable, NOT a live rate. Update when you quote.
  usdPerBdt: 0.0082,
  usdRateNote: "USD figures are estimates using an editable rate, not a live exchange rate.",
  roles: ["Websites", "Web applications", "Android apps", "Telegram bots", "Automation systems"],
  about: {
    intro:
      "I'm an independent developer based in Bangladesh. I build websites, web applications, Android apps, Telegram bots and automation systems, mostly as end-to-end products where I handle design, code and deployment myself.",
    philosophy:
      "Start with the problem, ship the smallest useful version, then improve it with real feedback. I would rather tell you something is a prototype than call it finished.",
    interests: ["Telegram bots and Mini Apps", "Flutter and Android apps", "Automation and AI API integration", "Healthcare and education tools", "Game development"],
    approach:
      "Clear scope before code, regular updates while building, and a working delivery you can run yourself, with source code and documentation.",
    goals:
      "Grow into a trusted independent studio that turns practical ideas into reliable digital products for Bangladeshi and international clients.",
  },
};

export const skills: { category: string; items: string[] }[] = [
  { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "PHP", "Python", "REST APIs", "Authentication", "Database integration"] },
  { category: "Mobile", items: ["Flutter", "Dart", "Android development", "Firebase / Supabase"] },
  { category: "Database & Cloud", items: ["PostgreSQL", "Supabase", "MySQL", "Cloud hosting", "API integration"] },
  { category: "Automation & Bots", items: ["Telegram Bot API", "Python automation", "Workflow automation", "AI API integration"] },
  { category: "Tools", items: ["Git", "GitHub", "VS Code", "Figma", "Unity"] },
];

export const process_: { title: string; receive: string }[] = [
  { title: "Discovery", receive: "A call or chat to understand your goal, users and constraints." },
  { title: "Requirement analysis", receive: "A written list of features, priorities and what is out of scope." },
  { title: "Proposal & planning", receive: "A quote, timeline estimate and milestone plan for your approval." },
  { title: "UI/UX design", receive: "Wireframes or mockups you can review before development starts." },
  { title: "Development", receive: "Regular progress updates and a staging link to try the work." },
  { title: "Testing", receive: "Fixes for issues found, plus a short list of known limitations." },
  { title: "Delivery", receive: "Deployed product, source code access and handover documentation." },
  { title: "Maintenance", receive: "Optional support plan for fixes, updates and small improvements." },
];

export const faqs = [
  { q: "How can I hire you?", a: "Use the Hire Me form, or contact me by email or WhatsApp with a short description of your project. I reply with questions or a rough estimate, then a written proposal." },
  { q: "What services do you provide?", a: "Websites, web apps, dashboards, Android apps, Telegram bots and Mini Apps, API work, automation and AI integration. Each service on this site shows whether it is Available, Limited or Coming Soon." },
  { q: "How long does development take?", a: "It depends on scope. A business website is often a few weeks; a custom app takes longer. Timelines on this site are estimates and are confirmed in your written proposal." },
  { q: "Do you work with international clients?", a: "Yes. I work remotely and communicate in English and Bangla." },
  { q: "Do you provide maintenance?", a: "Maintenance is optional and agreed separately, so you know what is covered and for how long." },
  { q: "How do payments work?", a: "Payment terms are written in each proposal, usually split into milestones. Accepted methods depend on your country and are confirmed before work begins." },
  { q: "Can I request custom features?", a: "Yes. Extra features are scoped and quoted before I build them, so the budget and timeline stay clear." },
  { q: "Do you work remotely?", a: "Yes, all work is remote." },
];

export const packages: import("./types").Package[] = [
  { id: "starter", name: "Starter", for: "Small business websites", priceBDT: null, timeline: "Estimated 1-3 weeks",
    includes: ["Responsive multi-section website", "Contact form or WhatsApp link", "Basic SEO setup", "Deployment on your hosting"],
    revisions: "2 revision rounds within agreed scope", maintenance: "Optional, quoted separately" },
  { id: "professional", name: "Professional", for: "Growing businesses and custom web apps", priceBDT: null, timeline: "Estimated 4-8 weeks",
    includes: ["Custom design and web app features", "User accounts and database", "Admin panel for your content", "API or payment integration where supported"],
    revisions: "3 revision rounds within agreed scope", maintenance: "Optional monthly plan", highlight: true },
  { id: "advanced", name: "Advanced", for: "Complex apps, automation and integrations", priceBDT: null, timeline: "Scoped per project",
    includes: ["Multi-role systems and dashboards", "Telegram bot / Mini App or Android app", "Automation and AI integrations", "Documentation and handover"],
    revisions: "Defined per milestone", maintenance: "Optional support agreement" },
];
