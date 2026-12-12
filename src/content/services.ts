import type { Service } from "./types";
// priceBDT: null means "quote on request". Set a number (e.g. 15000) to show "From BDT 15,000".
// availability: "available" | "limited" | "soon" -- update to match what you can really take on.
export const services: Service[] = [
  {
    "id": "business-website",
    "title": "Business Website Development",
    "group": "Web",
    "description": "A fast, responsive website that presents your business clearly and helps visitors contact you.",
    "features": [
      "Responsive design",
      "Contact and WhatsApp integration",
      "SEO-ready structure"
    ],
    "deliverables": [
      "Deployed website",
      "Source code",
      "Editing guide"
    ],
    "tech": [
      "Next.js",
      "React",
      "Tailwind CSS"
    ],
    "timeline": "1-3 weeks",
    "priceBDT": null,
    "availability": "available"
  },
  {
    "id": "ecommerce",
    "title": "E-commerce Development",
    "group": "Web",
    "description": "Online store with product catalogue, cart and order handling.",
    "features": [
      "Product catalogue",
      "Cart and checkout flow",
      "Order management"
    ],
    "deliverables": [
      "Store front end",
      "Admin for products/orders",
      "Deployment"
    ],
    "tech": [
      "Next.js",
      "Supabase",
      "Payment gateway APIs"
    ],
    "timeline": "4-8 weeks",
    "priceBDT": null,
    "availability": "limited"
  },
  {
    "id": "web-app",
    "title": "Web Application Development",
    "group": "Web",
    "description": "Custom web apps built around your workflow, with accounts and a database.",
    "features": [
      "User authentication",
      "Database-backed features",
      "Responsive UI"
    ],
    "deliverables": [
      "Working web app",
      "Source code",
      "Documentation"
    ],
    "tech": [
      "Next.js",
      "Node.js",
      "PostgreSQL"
    ],
    "timeline": "4-10 weeks",
    "priceBDT": null,
    "availability": "available"
  },
  {
    "id": "dashboard",
    "title": "Custom Dashboard Development",
    "group": "Web",
    "description": "Dashboards that turn your data into clear tables, charts and controls.",
    "features": [
      "Role-based access",
      "Tables and charts",
      "Data import/export"
    ],
    "deliverables": [
      "Dashboard app",
      "Role setup",
      "Handover notes"
    ],
    "tech": [
      "React",
      "Supabase",
      "Charts"
    ],
    "timeline": "3-6 weeks",
    "priceBDT": null,
    "availability": "available"
  },
  {
    "id": "android",
    "title": "Android Application Development",
    "group": "Mobile & Bots",
    "description": "Android apps for your idea, built with Flutter or a web-to-Android wrapper.",
    "features": [
      "Flutter or Capacitor build",
      "Firebase/Supabase backend",
      "APK delivery"
    ],
    "deliverables": [
      "APK file",
      "Source code",
      "Build guide"
    ],
    "tech": [
      "Flutter",
      "Dart",
      "Firebase"
    ],
    "timeline": "6-12 weeks",
    "priceBDT": null,
    "availability": "available"
  },
  {
    "id": "telegram-bot",
    "title": "Telegram Bot Development",
    "group": "Mobile & Bots",
    "description": "Bots that handle orders, support, promotion or community tasks inside Telegram.",
    "features": [
      "Commands and menus",
      "Database storage",
      "Admin controls"
    ],
    "deliverables": [
      "Running bot",
      "Source code",
      "Deployment guide"
    ],
    "tech": [
      "Telegram Bot API",
      "Python",
      "Node.js"
    ],
    "timeline": "1-4 weeks",
    "priceBDT": null,
    "availability": "available"
  },
  {
    "id": "mini-app",
    "title": "Telegram Mini App Development",
    "group": "Mobile & Bots",
    "description": "Web apps that open inside Telegram for richer experiences than chat alone.",
    "features": [
      "Telegram login",
      "Responsive UI",
      "Bot integration"
    ],
    "deliverables": [
      "Deployed Mini App",
      "Bot connection",
      "Source code"
    ],
    "tech": [
      "React",
      "Telegram Bot API",
      "Supabase"
    ],
    "timeline": "3-6 weeks",
    "priceBDT": null,
    "availability": "limited"
  },
  {
    "id": "api",
    "title": "API Development & Integration",
    "group": "Data & AI",
    "description": "Build your own API or connect third-party services reliably.",
    "features": [
      "REST endpoints",
      "Authentication",
      "Error handling"
    ],
    "deliverables": [
      "API service",
      "Documentation",
      "Tests where agreed"
    ],
    "tech": [
      "Node.js",
      "Python",
      "REST"
    ],
    "timeline": "1-4 weeks",
    "priceBDT": null,
    "availability": "available"
  },
  {
    "id": "database",
    "title": "Database Design",
    "group": "Data & AI",
    "description": "Clean database structure with access rules for your product.",
    "features": [
      "Schema design",
      "Access policies",
      "Migration scripts"
    ],
    "deliverables": [
      "Schema",
      "SQL scripts",
      "Diagram"
    ],
    "tech": [
      "PostgreSQL",
      "Supabase",
      "MySQL"
    ],
    "timeline": "1-2 weeks",
    "priceBDT": null,
    "availability": "available"
  },
  {
    "id": "ai-integration",
    "title": "AI Integration",
    "group": "Data & AI",
    "description": "Add AI features such as chat, summaries or classification through AI APIs.",
    "features": [
      "Prompt and flow design",
      "API integration",
      "Usage limits"
    ],
    "deliverables": [
      "Integrated feature",
      "Source code",
      "Cost notes"
    ],
    "tech": [
      "AI APIs",
      "Python",
      "Node.js"
    ],
    "timeline": "1-4 weeks",
    "priceBDT": null,
    "availability": "limited"
  },
  {
    "id": "automation",
    "title": "Business Automation",
    "group": "Data & AI",
    "description": "Automate repetitive tasks across the tools you already use.",
    "features": [
      "Workflow mapping",
      "Scheduled jobs",
      "Notifications"
    ],
    "deliverables": [
      "Automation scripts",
      "Run guide",
      "Monitoring notes"
    ],
    "tech": [
      "Python",
      "Workflow tools",
      "APIs"
    ],
    "timeline": "1-3 weeks",
    "priceBDT": null,
    "availability": "available"
  },
  {
    "id": "ui-ux",
    "title": "UI/UX Design",
    "group": "Design & Growth",
    "description": "Interface design for web and mobile before code is written.",
    "features": [
      "User flows",
      "Wireframes",
      "Visual mockups"
    ],
    "deliverables": [
      "Figma file",
      "Design system basics",
      "Handoff notes"
    ],
    "tech": [
      "Figma"
    ],
    "timeline": "1-3 weeks",
    "priceBDT": null,
    "availability": "available"
  },
  {
    "id": "redesign",
    "title": "Website Redesign",
    "group": "Design & Growth",
    "description": "Modernise an existing website while keeping what already works.",
    "features": [
      "Content review",
      "New design",
      "Performance improvements"
    ],
    "deliverables": [
      "Redesigned site",
      "Redirect plan",
      "Source code"
    ],
    "tech": [
      "Next.js",
      "Tailwind CSS"
    ],
    "timeline": "2-5 weeks",
    "priceBDT": null,
    "availability": "available"
  },
  {
    "id": "maintenance",
    "title": "Website Maintenance",
    "group": "Support",
    "description": "Ongoing updates and fixes for sites I or others built.",
    "features": [
      "Content updates",
      "Dependency updates",
      "Backups guidance"
    ],
    "deliverables": [
      "Monthly update summary"
    ],
    "tech": [
      "Varies"
    ],
    "timeline": "Ongoing",
    "priceBDT": null,
    "availability": "limited"
  },
  {
    "id": "bug-fixing",
    "title": "Bug Fixing",
    "group": "Support",
    "description": "Find and fix problems in an existing website, app or bot.",
    "features": [
      "Issue reproduction",
      "Fix and test",
      "Short report"
    ],
    "deliverables": [
      "Fixed code",
      "Change summary"
    ],
    "tech": [
      "Varies"
    ],
    "timeline": "Days to 2 weeks",
    "priceBDT": null,
    "availability": "available"
  },
  {
    "id": "consultation",
    "title": "Technical Consultation",
    "group": "Support",
    "description": "Advice on architecture, tools and how to build your idea sensibly.",
    "features": [
      "Scope review",
      "Tech recommendations",
      "Risk notes"
    ],
    "deliverables": [
      "Written summary"
    ],
    "tech": [
      "Any"
    ],
    "timeline": "1-3 sessions",
    "priceBDT": null,
    "availability": "available"
  },
  {
    "id": "digital-marketing",
    "title": "Digital Marketing",
    "group": "Design & Growth",
    "description": "Promotion support for digital products, starting with Telegram communities.",
    "features": [
      "Channel setup",
      "Campaign planning",
      "Reporting"
    ],
    "deliverables": [
      "Campaign plan"
    ],
    "tech": [
      "Telegram",
      "Analytics"
    ],
    "timeline": "Scoped per project",
    "priceBDT": null,
    "availability": "soon"
  },
  {
    "id": "seo",
    "title": "SEO Services",
    "group": "Design & Growth",
    "description": "Technical and on-page SEO so your site can be found.",
    "features": [
      "Metadata and structure",
      "Sitemap and robots",
      "Performance checks"
    ],
    "deliverables": [
      "SEO checklist",
      "Implemented fixes"
    ],
    "tech": [
      "Next.js",
      "Search Console"
    ],
    "timeline": "1-2 weeks",
    "priceBDT": null,
    "availability": "limited"
  },
  {
    "id": "video-editing",
    "title": "Video Editing",
    "group": "Design & Growth",
    "description": "Editing for promotional and social videos.",
    "features": [
      "Cuts and pacing",
      "Captions",
      "Export for platforms"
    ],
    "deliverables": [
      "Edited video"
    ],
    "tech": [
      "Editing software"
    ],
    "timeline": "Per video",
    "priceBDT": null,
    "availability": "soon"
  },
  {
    "id": "game-dev",
    "title": "Game Development",
    "group": "Design & Growth",
    "description": "Game prototypes and development with Unity.",
    "features": [
      "Prototype mechanics",
      "Multiplayer groundwork",
      "Build for target platform"
    ],
    "deliverables": [
      "Playable build",
      "Project files"
    ],
    "tech": [
      "Unity"
    ],
    "timeline": "Scoped per project",
    "priceBDT": null,
    "availability": "soon"
  }
];
