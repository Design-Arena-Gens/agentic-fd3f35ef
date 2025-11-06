import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Review the Evergreen Prosperity Journal terms and conditions covering content usage, AdSense-friendly policies, disclaimers, and governing law.",
  alternates: {
    canonical: "/terms",
  },
};

const clauses = [
  {
    title: "1. Acceptance of Terms",
    body:
      "By accessing Evergreen Prosperity Journal, you agree to these Terms & Conditions, our Privacy Policy, and all applicable laws. If you disagree with any part, please discontinue use immediately.",
  },
  {
    title: "2. Editorial Content",
    body:
      "All articles, frameworks, downloads, and multimedia assets are provided for informational purposes. We strive for accuracy but do not guarantee completeness or fitness for a specific purpose. Implementations should be validated with qualified professionals.",
  },
  {
    title: "3. Intellectual Property",
    body:
      "Evergreen Prosperity Journal and its licensors retain ownership of all content, trademarks, and branding. You may quote or share excerpts with attribution and a do-follow link. Republishing full articles, training materials, or data sets without written consent is prohibited.",
  },
  {
    title: "4. User Contributions",
    body:
      "When submitting comments, testimonials, or guest content, you grant us a non-exclusive, royalty-free license to publish, adapt, or moderate the material across our channels. We reserve the right to remove contributions that are defamatory, discriminatory, or violate applicable laws.",
  },
  {
    title: "5. Advertising and Affiliates",
    body:
      "We monetise via Google AdSense, sponsorships, and carefully vetted affiliate partnerships. Sponsored placements or affiliate links will be identified. We are not responsible for third-party offers, pricing, or service quality.",
  },
  {
    title: "6. Limitation of Liability",
    body:
      "To the fullest extent permitted by law, Evergreen Prosperity Journal, its owners, employees, and partners will not be liable for indirect, incidental, or consequential damages arising from your use of the site, reliance on our content, or interactions with advertisers.",
  },
  {
    title: "7. Indemnification",
    body:
      "You agree to indemnify and hold us harmless from claims, damages, or expenses arising from your breach of these terms or misuse of our services.",
  },
  {
    title: "8. Governing Law",
    body:
      "These terms are governed by the laws of the State of California, United States, without regard to its conflict of law provisions. Disputes shall be resolved in state or federal courts located in San Francisco County, California.",
  },
  {
    title: "9. Changes to Terms",
    body:
      "We may update these terms periodically. Continued use of the site after changes constitutes acceptance. Material updates will be announced prominently on the site or via email.",
  },
  {
    title: "10. Contact",
    body:
      "For questions or permissions, email legal@evergreenprosperityjournal.com or write to Evergreen Prosperity Journal, 2100 Market Street #1200, San Francisco, CA 94114, USA.",
  },
];

export default function TermsPage() {
  return (
    <div className="bg-white py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <header className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Terms &amp; Conditions</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">Effective Date: 15 January 2025</p>
        </header>
        <div className="space-y-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {clauses.map((clause) => (
            <section key={clause.title}>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{clause.title}</h2>
              <p className="mt-2">{clause.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
