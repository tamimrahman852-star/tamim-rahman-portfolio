"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { site, faqs as lf, packages as lp } from "@/content/site";
import { services as ls } from "@/content/services";
import { projects as lpr } from "@/content/projects";
import { posts as lpo } from "@/content/posts";
import type { Faq, Package, Post, Project, Service, Settings, Testimonial } from "@/content/types";
import { sbEnabled, sbRest } from "./supabase";

export const defaultSettings: Settings = {
  availability: site.availability, email: site.contact.email, whatsapp: site.contact.whatsapp, cvUrl: site.contact.cvUrl, profileImage: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/tamim.jpg`,
  usdPerBdt: site.usdPerBdt, upwork: site.upwork, intro: site.about.intro, philosophy: site.about.philosophy, approach: site.about.approach,
  goals: site.about.goals, interests: site.about.interests, social: site.social,
};
export interface Data { services: Service[]; projects: Project[]; posts: Post[]; faqs: Faq[]; packages: Package[]; testimonials: Testimonial[]; settings: Settings; live: boolean }
export const localData: Data = { services: ls, projects: lpr, posts: lpo, faqs: lf, packages: lp, testimonials: [], settings: defaultSettings, live: false };
export const localByKey: Record<string, unknown> = { services: ls, projects: lpr, posts: lpo, faqs: lf, packages: lp, testimonials: [], settings: defaultSettings };

const C = createContext<Data>(localData);
export function DataProvider({ children }: { children: ReactNode }) {
  const [d, setD] = useState<Data>(localData);
  useEffect(() => {
    if (!sbEnabled) return;
    sbRest("content?select=key,value").then((r) => (r.ok ? r.json() : [])).then((rows: { key: string; value: unknown }[]) => {
      if (!Array.isArray(rows) || rows.length === 0) return;
      const n: Data = { ...localData, live: true };
      for (const { key, value } of rows) {
        if (key === "settings" && value && typeof value === "object") n.settings = { ...defaultSettings, ...(value as Partial<Settings>) };
        else if (Array.isArray(value) && key in n) (n as unknown as Record<string, unknown>)[key] = value;
      }
      setD(n);
    }).catch(() => {});
  }, []);
  return <C.Provider value={d}>{children}</C.Provider>;
}
export const useData = () => useContext(C);
export const projectHref = (slug: string) => (lpr.some((p) => p.slug === slug) ? `/projects/${slug}/` : `/project/?slug=${encodeURIComponent(slug)}`);
export const postHref = (slug: string) => (lpo.some((p) => p.slug === slug) ? `/blog/${slug}/` : `/post/?slug=${encodeURIComponent(slug)}`);
