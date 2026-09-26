import { contact, faqItems } from "@/content/landing";
import {
  facebookUrl,
  legalName,
  mapsUrl,
  office,
  serviceArea,
  siteDescription,
  siteName,
  siteTitle,
  siteUrl,
} from "@/content/site";

export function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteName,
        inLanguage: "de-DE",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: siteUrl,
        name: siteTitle,
        description: siteDescription,
        inLanguage: "de-DE",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#service` },
        primaryImageOfPage: `${siteUrl}/hero.png`,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "#auf-einen-blick"],
        },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: legalName,
        legalName,
        url: siteUrl,
        logo: `${siteUrl}/logo.png`,
        image: `${siteUrl}/logo.png`,
        email: contact.email,
        telephone: office.phoneE164,
        foundingDate: office.foundingDate,
        founder: {
          "@type": "Person",
          name: office.founder,
        },
        sameAs: [facebookUrl],
        location: { "@id": `${siteUrl}/#service` },
      },
      {
        "@type": ["HomeHealthCareService", "MedicalBusiness"],
        "@id": `${siteUrl}/#service`,
        name: siteName,
        description: siteDescription,
        url: siteUrl,
        telephone: office.phoneE164,
        email: contact.email,
        image: `${siteUrl}/hero.png`,
        hasMap: mapsUrl,
        parentOrganization: { "@id": `${siteUrl}/#organization` },
        address: {
          "@type": "PostalAddress",
          streetAddress: office.street,
          addressLocality: office.city,
          postalCode: office.postalCode,
          addressRegion: office.region,
          addressCountry: office.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: office.latitude,
          longitude: office.longitude,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "17:00",
        },
        areaServed: serviceArea.map((name) =>
          name === "Landkreis Miesbach"
            ? { "@type": "AdministrativeArea", name }
            : { "@type": "Place", name },
        ),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Ambulante Pflege zuhause",
          itemListElement: [
            "Grundpflege",
            "Ärztlich verordnete Pflege",
            "Beratung zum Pflegegrad",
            "Hauswirtschaft",
          ].map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        isPartOf: { "@id": `${siteUrl}/#webpage` },
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
