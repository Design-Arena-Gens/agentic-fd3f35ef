import type { Metadata } from "next";
import { AdSlot } from "../../components/ad-slot";
import { ContactForm } from "../../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Evergreen Prosperity Journal",
  description:
    "Partner with Evergreen Prosperity Journal for AdSense-compliant editorial, research collaborations, and sustainable growth storytelling.",
  alternates: {
    canonical: "/contact",
  },
};

const reasons = [
  "Commission bespoke editorial series or whitepapers",
  "Co-develop data visualisations, toolkits, or product education",
  "Optimise for AdSense policies, site speed, and UX",
  "Request speaking engagements and executive briefings",
];

export default function ContactPage() {
  return (
    <div className="bg-white py-16 dark:bg-slate-950">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:px-8">
        <div className="space-y-8">
          <header className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Let’s build sustainable stories</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Share your goals and we’ll tailor a collaboration plan within two business days. We partner with climate innovators, conscious
              brands, and mission-led founders worldwide.
            </p>
          </header>
          <ContactForm />
        </div>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">How we can help</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Response window: 48 hours | Time zones: North America &amp; EMEA
            </p>
          </div>
          {/* AdSense Slot: contact-sidebar */}
          <AdSlot slotId="contact-sidebar" className="w-full rounded-2xl" />
        </aside>
      </div>
    </div>
  );
}
