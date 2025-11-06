import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Review the Evergreen Prosperity Journal disclaimer covering professional advice limitations, affiliate disclosures, and liability boundaries.",
  alternates: {
    canonical: "/disclaimer",
  },
};

const statements = [
  {
    title: "Professional Advice",
    body:
      "Evergreen Prosperity Journal publishes educational content. None of our articles, toolkits, or resources constitute legal, financial, tax, medical, or investment advice. Consult qualified professionals before acting on the information provided.",
  },
  {
    title: "Accuracy",
    body:
      "We conduct thorough research and cite trusted sources. However, sustainability policies, financial regulations, and technology capabilities evolve rapidly. We make no warranties about completeness or accuracy. Use discretion and verify details before implementation.",
  },
  {
    title: "Affiliate & Sponsorship Disclosure",
    body:
      "Some articles include affiliate links or sponsored content. We only recommend partners aligned with our editorial standards. Clicking affiliate links may generate commissions at no additional cost to you. Sponsored placements are clearly labelled.",
  },
  {
    title: "AdSense Advertising",
    body:
      "We serve advertisements through Google AdSense. Ads are delivered based on contextual relevance or consented personalisation. We do not control specific ad creatives. Report inappropriate ads via our contact form so we can escalate to Google.",
  },
  {
    title: "External Links",
    body:
      "Our site links to external websites for reference. We are not responsible for the content, privacy practices, or services on third-party sites.",
  },
  {
    title: "Limitation of Liability",
    body:
      "Evergreen Prosperity Journal, its owners, and collaborators shall not be liable for damages or losses resulting from reliance on our content or advertising partners. Use this site at your own risk.",
  },
  {
    title: "Contact",
    body:
      "Questions about this disclaimer may be directed to compliance@evergreenprosperityjournal.com.",
  },
];

export default function DisclaimerPage() {
  return (
    <div className="bg-white py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <header className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Disclaimer</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">Transparency matters. Please review these important notices.</p>
        </header>
        <div className="space-y-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {statements.map((statement) => (
            <section key={statement.title}>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{statement.title}</h2>
              <p className="mt-2">{statement.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
