import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = new URL("https://agentic-fd3f35ef.vercel.app");

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Evergreen Prosperity Journal | Sustainable Wealth & Purposeful Living",
    template: "%s | Evergreen Prosperity Journal",
  },
  description:
    "Evergreen Prosperity Journal publishes comprehensive guides on sustainable living, ethical wealth building, climate-smart business, and mindful leadership. Optimized for Google AdSense compliance.",
  keywords: [
    "sustainable living",
    "ethical finance",
    "green entrepreneurship",
    "mindful leadership",
    "AdSense compliant blog",
    "eco-friendly lifestyle",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Evergreen Prosperity Journal",
    description:
      "Practical strategies for conscious professionals seeking sustainable wealth, resilient systems, and purpose-driven growth.",
    url: siteUrl,
    siteName: "Evergreen Prosperity Journal",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Evergreen Prosperity Journal",
    description:
      "Future-ready insights for sustainable living, ethical finance, and mindful leadership.",
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: "Evergreen Research Collective" }],
};

export const viewport: Viewport = {
  themeColor: "#006d77",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-slate-50 antialiased dark:bg-slate-950`}>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
