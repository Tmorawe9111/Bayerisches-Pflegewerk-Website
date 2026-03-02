import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://baypw.de";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum der Bayerisches Pflegewerk GmbH – Angaben gemäß § 5 TMG.",
  robots: { index: false, follow: true },
  alternates: { canonical: `${siteUrl}/impressum` },
};

export default function ImpressumPage() {
  return (
    <Section>
      <Container className="max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Startseite", href: "/" },
            { label: "Impressum", href: "/impressum" },
          ]}
        />
        <h1 className="mb-10 font-serif text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Impressum
        </h1>

        <div className="space-y-8 text-base leading-relaxed text-text">
          <section>
            <p className="font-semibold text-text">Bayerisches Pflegewerk GmbH</p>
            <p className="mt-1">Zieblandstraße 3</p>
            <p>80799 München</p>
            <p className="mt-4">
              Handelsregister: HRB 304786 B
              <br />
              Registergericht: Amtsgericht München
            </p>
            <p className="mt-4">
              <strong>Vertreten durch:</strong>
              <br />
              Franz Kleber
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-serif text-2xl font-bold tracking-tight text-text sm:text-3xl">
              Kontakt
            </h2>
            <p>
              Telefon: +49 (0) 8022 915982-0
              <br />
              Mobil: +49 173 2152403
            </p>
            <p className="mt-2">
              E-Mail:{" "}
              <a
                href="mailto:info@baypw.de"
                className="text-brand-primary hover:underline"
              >
                info@baypw.de
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-serif text-2xl font-bold tracking-tight text-text sm:text-3xl">
              Verbraucherstreitbeilegung / Universalschlichtungsstelle
            </h2>
            <p>
              Wir sind nicht bereit oder verpflichtet, an
              Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
              teilzunehmen.
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
