const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://baypw.de";

export const siteUrl = configuredSiteUrl.replace(/\/$/, "");

/** Kein Wort doppelt, Länge nahe am Suchmaschinen-Maximum (unter 580 Pixeln). */
export const siteTitle =
  "Ambulante Pflege Tegernsee | Bayerisches Pflegewerk zuhause";

export const siteDescription =
  "Ambulante Pflege und Betreuung zuhause in Tegernsee und Bad Wiessee. Bezugspflege, Grundpflege und Beratung beim Bayerischen Pflegewerk am Lindenplatz 10.";

export const siteName = "Bayerisches Pflegewerk";

export const legalName = "Bayerisches Pflegewerk GmbH";

export const facebookUrl = "https://www.facebook.com/bayerischespflegewerk/";

export const office = {
  street: "Lindenplatz 10",
  postalCode: "83707",
  city: "Bad Wiessee",
  region: "Bayern",
  country: "DE",
  phone: "08022-915982-0",
  phoneE164: "+4980229159820",
  email: "info@baypw.de",
  openingHours: "Montag bis Freitag 8:00–17:00 Uhr",
  latitude: 47.7130076,
  longitude: 11.7253352,
  foundingDate: "2025-02-01",
  founder: "Franz Kleber",
};

export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Lindenplatz+10,+83707+Bad+Wiessee";

export const serviceArea = [
  "Bad Wiessee",
  "Tegernsee",
  "Tegernseer Tal",
  "Landkreis Miesbach",
] as const;
