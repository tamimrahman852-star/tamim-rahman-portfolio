import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms of service", alternates: { canonical: "/terms/" } };
export default function Terms() {
  return (
    <div className="container-x max-w-3xl pt-28 pb-20 sm:pt-36"><h1 className="h-section mb-6">Terms of service</h1>
      <div className="prose-x">
        <p>Last updated: 13 December 2026. These terms describe how this website and my services work in general. Each project is governed by a written proposal that takes priority over this page.</p>
        <h2>Website content</h2><p>Information on this site is provided in good faith. Service availability, timelines and prices are estimates until confirmed in a written proposal.</p>
        <h2>Projects and scope</h2><p>Work starts after scope, price and timeline are agreed in writing. Changes outside the agreed scope are quoted separately.</p>
        <h2>Revisions and delivery</h2><p>Revision rounds are limited and stated in the proposal. Delivery dates depend on timely feedback and materials from the client.</p>
        <h2>Payments</h2><p>Payment terms, usually milestone-based, are written in each proposal.</p>
        <h2>Intellectual property</h2><p>Ownership of delivered work is defined in the proposal and transfers according to its payment terms.</p>
        <h2>Liability</h2><p>I am not liable for indirect losses arising from the use of this website or from third-party services integrated into a project.</p>
      </div></div>
  );
}
