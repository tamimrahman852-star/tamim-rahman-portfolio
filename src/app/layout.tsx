import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { DataProvider } from "@/lib/data";
import { Tracker } from "@/components/Tracker";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Independent Full-Stack Developer, Bangladesh`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: site.name, title: `${site.name} | Independent Developer`, description: site.description, url: site.url, images: [{ url: `${site.url}/og-image.jpg`, width: 1200, height: 630, alt: "Tamim Rahman, independent developer from Bangladesh" }] },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: [`${site.url}/og-image.jpg`] },
  robots: { index: true, follow: true },
  verification: { google: "fRZh8QQBiwjVd9LFy6s_wmKWcETsK4wJfEaCBo-dVaw" },
  keywords: ["Tamim Rahman", "Tamim Rahman developer", "Bangladesh full-stack developer", "Telegram bot developer", "Flutter developer Bangladesh", "BoostGram", "UniTask", "Homeosphere", "Veylora"],
  authors: [{ name: "Tamim Rahman", url: site.url }],
};
export const viewport: Viewport = { themeColor: "#080c18", width: "device-width", initialScale: 1 };

const jsonLd = { "@context": "https://schema.org", "@type": "Person", image: `${site.url}/tamim.jpg`, alternateName: ["Tamim Rahman Developer", "tamimrahman852-star"], description: site.description, name: site.name, jobTitle: "Independent Full-Stack Developer", email: `mailto:${site.contact.email}`, knowsAbout: ["Web development", "Android apps", "Telegram bots", "Automation"], url: site.url, address: { "@type": "PostalAddress", addressCountry: "BD" }, sameAs: site.social.map((s) => s.href) };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Providers><DataProvider><Tracker /><Header /><main id="main">{children}</main><Footer /></DataProvider></Providers>
      </body>
    </html>
  );
}
