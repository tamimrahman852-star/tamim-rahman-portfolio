"use client";
import Link from "next/link";
import { useApp } from "@/lib/i18n";
import { site, skills, process_ } from "@/content/site";
import { useData } from "@/lib/data";
import { fmtBDT, fmtUSD, waLink, mailLink, prefill } from "@/lib/utils";

export function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return <div className="mb-10 sm:mb-14"><h2 className="h-section">{title}</h2>{sub && <p className="lead mt-3">{sub}</p>}</div>;
}

export function About() {
  const { t } = useApp(); const { settings: a } = useData();
  return (
    <section id="about" className="section border-t border-line"><div className="container-x grid gap-10 lg:grid-cols-[1fr_1.3fr]">
      <h2 className="h-section">{t("aboutT")}</h2>
      <div className="space-y-6">
        <p className="lead !max-w-none">{a.intro}</p>
        <dl className="grid gap-5 sm:grid-cols-2">
          <div><dt className="font-medium">Development philosophy</dt><dd className="mt-1 text-sm text-muted leading-relaxed">{a.philosophy}</dd></div>
          <div><dt className="font-medium">Working approach</dt><dd className="mt-1 text-sm text-muted leading-relaxed">{a.approach}</dd></div>
          <div><dt className="font-medium">Technical interests</dt><dd className="mt-1 text-sm text-muted leading-relaxed">{a.interests.join(", ")}</dd></div>
          <div><dt className="font-medium">Location</dt><dd className="mt-1 text-sm text-muted">{site.location} · works remotely with local and international clients</dd></div>
          <div className="sm:col-span-2"><dt className="font-medium">Career goals</dt><dd className="mt-1 text-sm text-muted leading-relaxed">{a.goals}</dd></div>
        </dl>
      </div>
    </div></section>
  );
}

export function Skills() {
  const { t } = useApp();
  return (
    <section id="skills" className="section border-t border-line"><div className="container-x">
      <SectionHead title={t("skillsT")} sub="Technologies I have used or can work with. No fake percentages." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <div key={s.category} className="card p-5">
            <h3 className="font-medium">{s.category}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{s.items.map((i) => <li key={i} className="chip !text-ink/90 hover:border-blue">{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </div></section>
  );
}

export function Process() {
  const { t } = useApp();
  return (
    <section id="process" className="section border-t border-line"><div className="container-x">
      <SectionHead title={t("processT")} sub="Eight steps, and what you receive at each one." />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {process_.map((p, i) => (
          <li key={p.title} className="card p-5"><span className="text-sm text-blue">Step {i + 1}</span><h3 className="mt-2 font-medium">{p.title}</h3><p className="mt-2 text-sm text-muted leading-relaxed">{p.receive}</p></li>
        ))}
      </ol>
    </div></section>
  );
}

export function Pricing() {
  const { t } = useApp();
  const { packages, settings } = useData();
  const msg = (n: string) => `Hello Tamim, I'd like a quote for the ${n} package.`;
  return (
    <section id="pricing" className="section border-t border-line"><div className="container-x">
      <SectionHead title={t("pricingT")} sub={`Final prices are confirmed in a written proposal after we agree on scope. ${site.usdRateNote}`} />
      <div className="grid gap-5 lg:grid-cols-3">
        {packages.map((p) => (
          <div key={p.id} className={`card flex flex-col p-6 ${p.highlight ? "border-blue" : ""}`}>
            <h3 className="text-lg font-medium">{p.name}</h3><p className="mt-1 text-sm text-muted">{p.for}</p>
            <p className="mt-5 text-2xl font-semibold">{p.priceBDT ? <>{t("from")} {fmtBDT(p.priceBDT)}</> : t("quoteOnRequest")}</p>
            {p.priceBDT && <p className="text-xs text-muted">{fmtUSD(p.priceBDT, settings.usdPerBdt)}</p>}
            <p className="mt-1 text-sm text-muted">{p.timeline}</p>
            <ul className="mt-5 space-y-2 text-sm">{p.includes.map((i) => <li key={i} className="flex gap-2"><span className="text-ok">✓</span>{i}</li>)}</ul>
            <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm text-muted"><div><dt className="inline font-medium text-ink">Revisions: </dt><dd className="inline">{p.revisions}</dd></div><div><dt className="inline font-medium text-ink">Maintenance: </dt><dd className="inline">{p.maintenance}</dd></div></dl>
            <button onClick={() => prefill({ projectType: "Other", message: msg(p.name) })} className={`${p.highlight ? "btn-primary" : "btn-ghost"} mt-6`}>{t("requestQuote")}</button>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">Need something different? Ask for a custom quotation.</p>
    </div></section>
  );
}

export function Testimonials() {
  const { t } = useApp();
  const items = useData().testimonials.filter((x) => x.published);
  return (
    <section className="section border-t border-line"><div className="container-x">
      <SectionHead title={t("testimonialsT")} />
      {items.length === 0 ? <p className="card p-8 text-muted">{t("noTestimonials")}</p> : (
        <div className="grid gap-4 md:grid-cols-2">{items.map((i) => <figure key={i.name} className="card p-6"><blockquote>{i.quote}</blockquote><figcaption className="mt-3 text-sm text-muted">{i.name}, {i.role}</figcaption></figure>)}</div>
      )}
    </div></section>
  );
}

export function Faq() {
  const { t } = useApp();
  const { faqs } = useData();
  return (
    <section id="faq" className="section border-t border-line"><div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
      <h2 className="h-section">{t("faqT")}</h2>
      <div className="divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">{f.q}<span className="text-muted transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 text-sm text-muted leading-relaxed">{f.a}</p></details>
        ))}
      </div>
    </div></section>
  );
}
export { waLink, mailLink };
