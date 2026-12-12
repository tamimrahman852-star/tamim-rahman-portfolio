"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "bn";
const dict = {
  en: {
    home: "Home", about: "About", skills: "Skills", services: "Services", projects: "Projects", process: "Process", pricing: "Pricing", faq: "FAQ", blog: "Blog", contact: "Contact",
    hireMe: "Hire me", exploreProjects: "Explore projects", downloadCv: "Download CV", search: "Search",
    headline: "Turning ideas into powerful digital experiences.",
    sub: "I build modern websites, intelligent applications, Telegram bots and digital solutions that help businesses grow.",
    buildBoard: "What I'm building", statusNote: "Statuses are shown as they really are.",
    aboutT: "About me", skillsT: "Skills and technologies", servicesT: "Services", projectsT: "Featured projects", processT: "How we work together",
    pricingT: "Packages", testimonialsT: "Client feedback", contactT: "Discuss your project", faqT: "Questions people ask", blogT: "Knowledge center",
    requestQuote: "Request a quote", details: "Details", features: "Features", deliverables: "Deliverables", tech: "Technology", timeline: "Estimated timeline",
    quoteOnRequest: "Quote on request", from: "From", all: "All", viewCase: "Read case study", noTestimonials: "Client testimonials will appear here as projects are completed.",
    send: "Send message", sending: "Sending...", copyEmail: "Copy email", copied: "Copied", whatsapp: "Contact on WhatsApp", emailMe: "Email me",
    privacy: "Privacy policy", terms: "Terms of service", backTop: "Back to top", noResults: "Nothing matches that search.", available: "Available", limited: "Limited", soon: "Coming soon",
  },
  bn: {
    home: "হোম", about: "পরিচিতি", skills: "দক্ষতা", services: "সেবা", projects: "প্রজেক্ট", process: "কাজের ধাপ", pricing: "প্যাকেজ", faq: "প্রশ্নোত্তর", blog: "ব্লগ", contact: "যোগাযোগ",
    hireMe: "আমাকে হায়ার করুন", exploreProjects: "প্রজেক্ট দেখুন", downloadCv: "সিভি ডাউনলোড", search: "খুঁজুন",
    headline: "আপনার আইডিয়াকে রূপ দিই শক্তিশালী ডিজিটাল অভিজ্ঞতায়।",
    sub: "আমি আধুনিক ওয়েবসাইট, স্মার্ট অ্যাপ্লিকেশন, টেলিগ্রাম বট ও ডিজিটাল সমাধান তৈরি করি, যা ব্যবসা বাড়াতে সাহায্য করে।",
    buildBoard: "আমি যা তৈরি করছি", statusNote: "প্রতিটি প্রজেক্টের আসল অবস্থা দেখানো হয়েছে।",
    aboutT: "আমার সম্পর্কে", skillsT: "দক্ষতা ও প্রযুক্তি", servicesT: "সেবাসমূহ", projectsT: "নির্বাচিত প্রজেক্ট", processT: "একসাথে কাজের ধাপ",
    pricingT: "প্যাকেজ", testimonialsT: "ক্লায়েন্টের মতামত", contactT: "আপনার প্রজেক্ট নিয়ে কথা বলুন", faqT: "সাধারণ প্রশ্ন", blogT: "নলেজ সেন্টার",
    requestQuote: "কোটেশন চান", details: "বিস্তারিত", features: "ফিচার", deliverables: "যা পাবেন", tech: "প্রযুক্তি", timeline: "আনুমানিক সময়",
    quoteOnRequest: "কোটেশনে জানানো হবে", from: "শুরু", all: "সব", viewCase: "কেস স্টাডি পড়ুন", noTestimonials: "প্রজেক্ট সম্পন্ন হলে ক্লায়েন্টদের মতামত এখানে দেখানো হবে।",
    send: "বার্তা পাঠান", sending: "পাঠানো হচ্ছে...", copyEmail: "ইমেইল কপি", copied: "কপি হয়েছে", whatsapp: "হোয়াটসঅ্যাপে যোগাযোগ", emailMe: "ইমেইল করুন",
    privacy: "গোপনীয়তা নীতি", terms: "সেবার শর্তাবলী", backTop: "উপরে যান", noResults: "কিছু পাওয়া যায়নি।", available: "চালু আছে", limited: "সীমিত", soon: "শীঘ্রই আসছে",
  },
} as const;
export type Key = keyof typeof dict.en;

interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string; theme: "dark" | "light"; toggleTheme: () => void }
const C = createContext<Ctx | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    try {
      const l = localStorage.getItem("lang") as Lang | null; if (l === "bn" || l === "en") setLangState(l);
      const th = localStorage.getItem("theme"); if (th === "light" || th === "dark") setTheme(th);
    } catch {}
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; document.documentElement.lang = lang; }, [theme, lang]);
  const setLang = useCallback((l: Lang) => { setLangState(l); try { localStorage.setItem("lang", l); } catch {} }, []);
  const toggleTheme = useCallback(() => setTheme((p) => { const n = p === "dark" ? "light" : "dark"; try { localStorage.setItem("theme", n); } catch {} return n; }), []);
  const t = useCallback((k: Key) => dict[lang][k], [lang]);
  return <C.Provider value={{ lang, setLang, t, theme, toggleTheme }}>{children}</C.Provider>;
}
export function useApp() { const c = useContext(C); if (!c) throw new Error("useApp must be used inside Providers"); return c; }
