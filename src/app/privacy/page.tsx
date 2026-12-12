import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy/" } };
export default function Privacy() {
  return (
    <div className="container-x max-w-3xl pt-28 pb-20 sm:pt-36"><h1 className="h-section mb-6">Privacy policy</h1>
      <div className="prose-x">
        <p>Last updated: 13 December 2026. This policy explains how this website handles information. It is a plain-language summary, not legal advice.</p>
        <h2>What I collect</h2><p>Only what you submit through the contact form: name, email, optional WhatsApp number, company, project details and links. If you contact me by email or WhatsApp, I see the details you send there.</p>
        <h2>How it is used</h2><p>To reply to your enquiry and prepare a proposal. I do not sell your information or add you to marketing lists without asking.</p>
        <h2>Storage and sharing</h2><p>Form submissions pass through the third-party form service FormSubmit (formsubmit.co) and are delivered to the owner's email. Details are shared with other parties only when needed to handle your enquiry or when the law requires it.</p>
        <h2>Local storage and analytics</h2><p>The site stores your theme and language choice in your browser. If analytics is enabled, it uses Umami, a privacy-friendly tool that counts visits, pages viewed, country and button clicks without cookies and without tracking you across other sites or storing personal profiles. The site does not use advertising cookies.</p>
        <h2>Your choices</h2><p>You can ask me to delete or correct the information you sent by contacting me through the channels on this site.</p>
      </div></div>
  );
}
