import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "../../components/ad-slot";

export const metadata: Metadata = {
  title: "About Evergreen Prosperity Journal",
  description:
    "Learn about the Evergreen Prosperity Journal editorial collective, our mission, and the sustainable research methodology behind our AdSense-ready publications.",
  alternates: {
    canonical: "/about",
  },
};

const principles = [
  {
    title: "Editorial Integrity",
    body:
      "Every article is independently researched, fact-checked, and structured to meet the highest standards of readability and advertiser trust. We cite primary sources, interview subject-matter experts, and back claims with verifiable data.",
  },
  {
    title: "Monetization Ethics",
    body:
      "AdSense compliance is more than a checkbox. We plan layouts with accessibility, user intent, and ad-viewability in mind so that monetization never compromises experience.",
  },
  {
    title: "Sustainable Growth",
    body:
      "We produce frameworks that help founders, operators, and investors lead climate-conscious businesses while nurturing the wellbeing of teams and communities.",
  },
];

const team = [
  {
    name: "Amelia Hart",
    role: "Editor-in-Chief",
    bio: "Former clean energy strategist who now leads long-form research, interview series, and editorial standards across the publication.",
  },
  {
    name: "Ravi Kapoor",
    role: "Director of Capital Insights",
    bio: "Impact finance specialist translating complex climate risk analytics into actionable playbooks for investors and CFOs.",
  },
  {
    name: "Selene Ibarra",
    role: "Culture & Experience Editor",
    bio: "Designs mindful leadership primers and ensures our UX choices honour neurodiverse and global audiences.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white py-16 dark:bg-slate-950">
      <div className="mx-auto flex max-w-5xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
        <header className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">About Evergreen Prosperity Journal</h1>
          <p className="text-base text-slate-600 dark:text-slate-300">
            We are a research-driven editorial collective publishing premium guides on sustainable living, ethical finance, climate-ready
            operations, and regenerative leadership. Our work is trusted by growth-stage founders, corporate innovation teams, and impact
            investors seeking AdSense-ready content aligned with purpose.
          </p>
        </header>

        <section className="grid gap-6 sm:grid-cols-3">
          {principles.map((principle) => (
            <div key={principle.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{principle.title}</h2>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{principle.body}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Research Methodology</h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Each feature begins with landscape analysis, interview transcripts, and third-party dataset reviews. We synthesise insights into
              modular frameworks paired with worksheets, dashboards, and operating checklists. Articles undergo editorial review, plagiarism
              screening, SEO optimisation, and accessibility audits before publication.
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Our internal knowledge graph connects case studies, policies, and metrics so readers can cross-reference related playbooks.
              Subscribers receive quarterly compendiums, while custom partners access research sprints tailored to their strategic roadmap.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500"
            >
              Commission a research engagement
            </Link>
          </div>
          <div className="space-y-6">
            {/* AdSense Slot: about-sidebar */}
            <AdSlot slotId="about-sidebar" className="w-full rounded-2xl" />
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">Certifications</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <li>Google News Publisher</li>
                <li>Climate Neutral Publishing Pledge 2025</li>
                <li>Inclusive Journalism Collective Member</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Editorial Leads</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {team.map((person) => (
              <div key={person.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{person.name}</h3>
                <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-300">{person.role}</p>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{person.bio}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
