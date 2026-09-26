import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CookieBanner } from "@/components/CookieBanner";
import { office, siteDescription, siteName, siteTitle, siteUrl } from "@/content/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Bayerisches Pflegewerk",
  },
  description: siteDescription,
  keywords: [
    "ambulante Pflege Tegernsee",
    "Pflegedienst Bad Wiessee",
    "Bayerisches Pflegewerk",
    "Grundpflege zuhause",
    "Pflegegrad Beratung",
    "Betreuung im Tegernseer Tal",
  ],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/hero.png", width: 1200, height: 630, alt: "Bayerisches Pflegewerk – ambulante Pflege am Tegernsee" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "de-DE": siteUrl,
    },
  },
  other: {
    "geo.region": "DE-BY",
    "geo.placename": office.city,
    "geo.position": `${office.latitude};${office.longitude}`,
    ICBM: `${office.latitude}, ${office.longitude}`,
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
