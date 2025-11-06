import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Understand how Evergreen Prosperity Journal collects, processes, and safeguards personal information, including AdSense cookies, analytics tools, and consent mechanisms.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const sections = [
  {
    title: "1. Overview",
    content:
      "Evergreen Prosperity Journal (\"we\", \"us\", \"our\") operates as a digital publication focused on sustainable living, ethical finance, and climate-forward innovation. We respect your privacy and commit to handling personal information transparently and responsibly. This policy explains how we collect, use, share, and store personal data when you visit our website, subscribe to updates, submit inquiries, or interact with advertisements delivered through Google AdSense and trusted partners.",
  },
  {
    title: "2. Data We Collect",
    content:
      "We collect information in three primary ways: (a) data you provide voluntarily, such as your name, email address, company, and project details when you complete a contact form or request resources; (b) data captured automatically via cookies, log files, Google Analytics 4, and server telemetry, including IP address, device characteristics, browser type, geolocation inferred from IP, and usage patterns; (c) data from third-party advertising and affiliate networks such as Google AdSense that may include ad impressions, clicks, engagement metrics, and audience segments derived from aggregated, pseudonymised data.",
  },
  {
    title: "3. Cookie Usage and Google AdSense",
    content:
      "Our site uses first-party and third-party cookies to maintain secure sessions, remember preferences, analyse performance, and serve relevant advertising. Google AdSense relies on cookies (including DoubleClick cookies) to deliver personalised or non-personalised ads depending on your consent choices. You can manage preferences using the cookie banner presented upon your first visit or by adjusting settings within your browser. To opt out of personalised advertising, visit https://adssettings.google.com. Google may use aggregated data to evaluate ad performance; we do not have access to users' personally identifiable information for ad personalisation.",
  },
  {
    title: "4. Legal Bases under GDPR/UK GDPR",
    content:
      "We process personal data according to the following legal bases: (a) Consent: for sending newsletters, marketing communications, and serving personalised ads. (b) Legitimate Interests: to maintain site security, prevent abuse, and understand aggregated audience insights. (c) Contractual Necessity: to respond to project inquiries and deliver requested services. (d) Legal Obligation: to comply with regulatory reporting, tax, or law enforcement requests when required. Users in the European Economic Area, Switzerland, and the United Kingdom may withdraw consent at any time without affecting the lawfulness of processing prior to withdrawal.",
  },
  {
    title: "5. CCPA & CPRA Disclosures",
    content:
      "Residents of California have the right to know what categories of personal information we collect, request deletion of personal data (subject to legal exceptions), and opt out of the sale or sharing of personal information for cross-context behavioural advertising. We do not sell personal information. To exercise your rights, please contact privacy@evergreenprosperityjournal.com. We will respond within 45 days and will not discriminate against you for exercising your privacy rights.",
  },
  {
    title: "6. Data Retention",
    content:
      "We retain contact form submissions and client correspondence for up to five years to manage ongoing collaborations and maintain accurate financial records. Analytics and log data are stored for up to 26 months unless a shorter retention period is requested. Advertising cookies follow the retention schedules set by Google AdSense. When data is no longer required, we delete or anonymise it in accordance with industry best practices.",
  },
  {
    title: "7. Data Security",
    content:
      "Our infrastructure is hosted on SOC 2 compliant platforms with encryption in transit (TLS 1.2+) and encryption at rest. We enforce least-privilege access, multi-factor authentication, and periodic security reviews. While we take reasonable precautions, no method of transmission or storage is completely secure; please contact us immediately if you suspect unauthorised access.",
  },
  {
    title: "8. International Transfers",
    content:
      "We operate globally and may transfer information to servers located in the United States or other jurisdictions. When transferring personal data from the EU, UK, or Switzerland, we rely on Data Processing Agreements and Standard Contractual Clauses approved by the European Commission. Our advertising partners, including Google, also maintain transfer safeguards as required by GDPR and regional regulations.",
  },
  {
    title: "9. Children’s Privacy",
    content:
      "Our services are intended for professionals aged 18 and over. We do not knowingly solicit or collect personal data from children under 16. If you believe a child has provided us information, contact privacy@evergreenprosperityjournal.com so we can delete the data promptly.",
  },
  {
    title: "10. Your Rights",
    content:
      "Depending on your jurisdiction, you may have rights to access, rectify, erase, restrict, or port your personal data. You may also object to certain processing activities. Submit requests by emailing privacy@evergreenprosperityjournal.com or by mailing Evergreen Prosperity Journal, 2100 Market Street #1200, San Francisco, CA 94114. We may verify identity before fulfilling requests.",
  },
  {
    title: "11. Updates to this Policy",
    content:
      "We review our privacy commitments regularly to reflect product updates, regulatory changes, or new data practices. We will post an updated effective date at the top of this page and, when material changes occur, provide additional notice via email or on-site messaging.",
  },
  {
    title: "12. Contact",
    content:
      "For privacy questions, data access requests, or AdSense inquiries, contact our Data Protection Officer at privacy@evergreenprosperityjournal.com. Postal mail can be addressed to Evergreen Prosperity Journal, 2100 Market Street #1200, San Francisco, CA 94114, USA.",
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="bg-white py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <header className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Privacy Policy</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">Effective Date: 15 January 2025</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            This policy explains how we collect, use, and protect your information when you interact with our website, newsletters, and
            advertising partners such as Google AdSense.
          </p>
        </header>
        <div className="space-y-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{section.title}</h2>
              <p className="mt-2">{section.content}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
