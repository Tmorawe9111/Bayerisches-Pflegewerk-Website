import { contact, faqItems } from "@/content/landing";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://baypw.de";

export function StructuredData() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#organization`,
    name: "Bayerisches Pflegewerk",
    description:
      "Ambulanter Pflegedienst am Tegernsee und in der Region: verlässliche ambulante Pflege, Bezugspflege, Betreuung und Beratung zuhause.",
    url: siteUrl,
    telephone: contact.phone,
    email: contact.email,
    image: `${siteUrl}/logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lindenplatz 10",
      addressLocality: "Bad Wiessee",
      postalCode: "83707",
      addressRegion: "Bayern",
      addressCountry: "DE",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
    areaServed: [
      { "@type": "City", name: "Tegernsee" },
      { "@type": "City", name: "Bad Wiessee" },
      { "@type": "AdministrativeArea", name: "Landkreis Miesbach" },
    ],
  };

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Bayerisches Pflegewerk GmbH",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description: "Ambulanter Pflegedienst – Pflege und Betreuung zuhause in der Region Tegernsee.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lindenplatz 10",
      addressLocality: "Bad Wiessee",
      postalCode: "83707",
      addressCountry: "DE",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contact.phone,
      email: contact.email,
      areaServed: "DE",
      availableLanguage: "German",
    },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const jsonLd = [localBusiness, organization, faqPage];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
