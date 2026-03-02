import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CookieBanner } from "@/components/CookieBanner";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-inter",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://baypw.de";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bayerisches Pflegewerk – Ambulante Pflege in Tegernsee & Bad Wiessee",
    template: "%s | Bayerisches Pflegewerk",
  },
  description:
    "Seniorenfreundliche, verständliche Informationen rund um ambulante Pflege, Betreuung und Entlastung im Alltag. Pflegedienst Tegernsee, Bad Wiessee.",
  keywords: [
    "ambulante Pflege",
    "Pflege Tegernsee",
    "Bayerisches Pflegewerk",
    "Pflegedienst Tegernsee",
    "ambulante Pflege Bad Wiessee",
    "Betreuung Senioren",
    "Grundpflege",
    "ärztliche Pflege",
    "Pflegegrad",
    "ambulanter Pflegedienst",
    "Pflege zuhause",
    "Seniorenpflege",
    "Pflegedienst finden",
    "Betreuung zuhause",
    "ambulante Pflege Kosten",
    "Pflegegrad beantragen",
    "Pflege Angehörige",
    "Pflege Bad Wiessee",
  ],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: siteUrl,
    siteName: "Bayerisches Pflegewerk",
    title: "Bayerisches Pflegewerk – Ambulante Pflege in Tegernsee & Bad Wiessee",
    description:
      "Ambulante Pflege und Betreuung zuhause. Am Tegernsee und in der Region: verlässliche Pflege, Bezugspflege und Beratung.",
    images: [{ url: "/hero.png", width: 1200, height: 630, alt: "Bayerisches Pflegewerk – Ambulante Pflege Tegernsee" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bayerisches Pflegewerk – Ambulante Pflege in Tegernsee & Bad Wiessee",
    description:
      "Ambulante Pflege und Betreuung zuhause. Am Tegernsee und in der Region: verlässliche Pflege und Beratung.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${inter.variable} font-sans bg-bg text-text antialiased`}>
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-[200%] rounded bg-[#004D7A] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#004D7A]"
        >
          Zum Inhalt springen
        </a>
        <CookieBanner />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
