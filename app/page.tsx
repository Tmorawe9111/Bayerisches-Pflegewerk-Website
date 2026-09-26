import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { ServiceGrid } from "@/components/ServiceGrid";
import { FAQSection } from "@/components/FAQ";
import { ContactForm } from "@/components/ContactForm";
import { StructuredData } from "@/components/StructuredData";
import {
  hero,
  trustBadges,
  servicesIntro,
  ambulantePflegeBeiUns,
  contact,
} from "@/content/landing";
import { mapsUrl, office, siteDescription, siteTitle, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: siteTitle },
  description: siteDescription,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
  },
  twitter: {
    title: siteTitle,
    description: siteDescription,
  },
};

function TrustBadgeCard({
  badge,
}: {
  badge: { label: string; body: string; image?: string; imageAlt?: string };
}) {
  return (
    <div className="overflow-hidden rounded-[var(--radius)] border border-border/60 bg-surface shadow-[var(--shadow)]/40">
      {badge.image && (
        <div className="relative h-32 sm:h-40 w-full">
          <Image
            src={badge.image}
            alt={badge.imageAlt ?? badge.label}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-dark/60 via-blue-dark/10 to-transparent" />
        </div>
      )}
      <div className="p-4 sm:p-5">
        <p className="font-semibold text-text text-sm sm:text-base">{badge.label}</p>
        <p className="mt-1 text-muted text-xs sm:text-sm">{badge.body}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <StructuredData />
      {/* Hero – großes Bild, weicher Übergang nach unten ins Hellblau */}
      <section id="top" className="relative w-full min-h-[75vh] flex flex-col items-center justify-center overflow-hidden">
          <Image
            src="/hero.png"
            alt="Bayerisches Pflegewerk – ambulante Pflege am Tegernsee"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.08) 70%, var(--blue-section) 100%)",
            }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight max-w-4xl">
              {hero.title}
            </h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
              {hero.subtitle}
            </p>
            <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl">
              {hero.tagline}
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#kontakt"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-primary transition-colors hover:bg-white/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                >
                  {hero.primaryCta}
                </a>
                <a
                  href="#leistungen"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border-2 border-white bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                >
                  {hero.secondaryCta}
                </a>
              </div>
              {hero.primaryCtaSubline && (
                <span className="text-xs sm:text-sm text-white/80">{hero.primaryCtaSubline}</span>
              )}
            </div>
          </div>
      </section>

      {/* Franz & Team – Bild und persönlicher Text */}
      <Section className="bg-blue-section">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 items-center lg:items-stretch">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:h-full overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow)]">
              <Image
                src="/franz-team.png"
                alt="Franz mit Team – Bayerisches Pflegewerk, ein besonderer Moment am Tegernsee"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="space-y-5">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text leading-tight">
                Manchmal beginnt etwas Großes genau dort, wo man zuhause ist.
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Ich bin Franz, 28 Jahre alt, am Tegernsee aufgewachsen und stolz darauf, mit dem Bayerischen Pflegewerk einen Beitrag für unsere Region leisten zu dürfen.
              </p>
              <p className="text-base text-muted leading-relaxed">
                Nach meinem BWL-Studium war für mich klar: Das Gesundheitswesen braucht neue Strukturen, unternehmerisches Denken und vor allem den Mut, Pflege neu zu gestalten.
              </p>
              <p className="text-base text-muted leading-relaxed">
                Am 1. Februar 2025 haben wir mit dem Bayerischen Pflegewerk Tegernsee unseren ersten Standort eröffnet und sind in unser Büro am Lindenplatz 10 in Bad Wiessee eingezogen. Ein besonderer Moment – und gleichzeitig erst der Anfang.
              </p>
              <p className="text-base text-muted leading-relaxed">
                Mein Ziel ist es, Pflegekräfte sichtbar zu machen und eine Versorgung aufzubauen, die Menschlichkeit und Professionalität verbindet.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Ambulante Pflege bei uns – Bild links, 4 Kacheln rechts (spiegelverkehrt zu Franz), kompakt */}
      <Section id="ablauf" className="bg-blue-section py-10 sm:py-14">
        <Container>
          <div className="mb-6 sm:mb-8 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-text tracking-tight">
              Ambulante Pflege bei uns
            </h2>
            <p className="mt-3 text-base sm:text-lg text-text font-medium leading-snug">
              Drei Säulen, die unsere Arbeit in der Region tragen: Vertrauen, Entlastung und eine Beratung, die Sie ernst nimmt.
            </p>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
              Wir unterstützen Sie und Ihre Angehörigen dort, wo es am wichtigsten ist: zuhause. Mit verlässlicher Bezugspflege, spürbarer Entlastung im Alltag und einer Beratung, die verständlich bleibt und Sie Schritt für Schritt begleitet. So bleibt Zuhause der beste Ort – und Sie behalten die Kontrolle.
            </p>
          </div>
          <div className="grid gap-3 sm:gap-4 lg:grid-cols-[1fr_1fr] lg:items-stretch">
            {/* Links: ein Bild, gleiche Höhe wie die 4 Kacheln rechts */}
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:h-full overflow-hidden rounded-xl shadow-md order-2 sm:order-1">
              <Image
                src="/images/ambulante-bereich-side.png"
                alt="Ambulante Pflege und Betreuung zuhause – Bayerisches Pflegewerk Tegernsee"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-blue-dark/20" />
            </div>
            {/* Rechts: 4 Kacheln in 2x2, gleiche Höhe wie Bild links (spiegelverkehrt) */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 order-1 sm:order-2 lg:h-full lg:min-h-0">
              {ambulantePflegeBeiUns.map((item) => (
                <article
                  key={item.title}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-surface shadow-sm border border-white/80 hover:shadow-md transition-shadow"
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-dark/50 via-transparent to-transparent" />
                  <h3 className="absolute bottom-2 left-2 right-2 text-sm sm:text-base font-bold text-white drop-shadow-md">
                    {item.title}
                  </h3>
                </article>
              ))}
              <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-surface p-3 sm:p-4">
                <Image
                  src="/logo.png"
                  alt="Bayerisches Pflegewerk"
                  width={56}
                  height={56}
                  className="h-12 w-12 sm:h-14 sm:w-14 object-contain"
                />
                <p className="mt-2 text-center text-[10px] sm:text-xs font-medium uppercase tracking-wider text-text/80 leading-tight">
                  VERLÄSSLICHE QUALITÄT.
                </p>
                <p className="text-center text-[10px] sm:text-xs font-medium uppercase tracking-wider text-text/80 leading-tight">
                  MENSCHLICH GETRAGEN.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Leistungen – Bildkarten 2x2 */}
      <Section id="leistungen" className="bg-surface-subtle">
        <Container>
          <div className="mb-8">
            <span className="inline-block rounded bg-white/90 px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider text-text/80">
              Service
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-text">
              Unsere Leistungen
            </h2>
            <p className="mt-2 text-base text-muted max-w-2xl leading-relaxed">
              {servicesIntro}
            </p>
          </div>
          <ServiceGrid />
        </Container>
      </Section>

      {/* Pflegegrad & Kosten */}
      <Section id="pflegegrad" className="bg-blue-section">
        <Container className="max-w-4xl">
          <div className="relative mb-6 overflow-hidden rounded-2xl shadow-[0_16px_40px_rgba(15,23,42,0.18)]">
            <div className="relative h-40 sm:h-56 w-full">
              <Image
                src="/images/leistung-beratung.png"
                alt="Beratung zu Pflegegrad und Leistungen – Bayerisches Pflegewerk Tegernsee"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-dark/65 via-blue-dark/10 to-transparent" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-text">
            Pflegegrad & Kosten verständlich erklärt
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
            Viele Begriffe, wenig Zeit: Wir übersetzen Pflegegrad, Leistungen und Kosten in klare Schritte und zeigen, welche Unterstützung möglich ist.
          </p>
          <div className="mt-6 space-y-4 text-sm sm:text-[15px] text-muted leading-relaxed">
            <p><span className="font-semibold text-text">Bin ich pflegebedürftig?</span> Wenn der Alltag ohne Hilfe schwer wird – bei Körperpflege, Mobilität oder Orientierung – kann ein Pflegegrad sinnvoll sein. Wir ordnen Ihre Situation gemeinsam ein.</p>
            <p><span className="font-semibold text-text">Wo stelle ich den Antrag?</span> Der Pflegegrad wird bei der Pflegekasse Ihrer Krankenkasse beantragt, telefonisch oder schriftlich. Auf Wunsch bereiten wir den Antrag mit Ihnen vor.</p>
            <p><span className="font-semibold text-text">Wie läuft die Begutachtung ab?</span> Der Medizinische Dienst (oder Medicproof bei Privatversicherten) besucht Sie zu Hause und prüft, wie selbstständig Sie im Alltag sind. Wir erklären, was Sie erwartet, und begleiten Sie bei Rückfragen.*</p>
            <p><span className="font-semibold text-text">Was bedeutet der Pflegegrad für die Kosten?</span> Je höher der Pflegegrad, desto mehr Unterstützung steht zur Verfügung – etwa für ambulante Pflege, Entlastungsleistungen oder Kurzzeitpflege. Wir rechnen mit Ihnen durch, was die Kasse übernimmt und was ggf. privat bleibt.*</p>
          </div>
          <p className="mt-3 text-[11px] text-muted/80">*Angaben nach aktuellem Pflegerecht; individuelle Ansprüche können abweichen. Wir beraten Sie persönlich zu Ihrer Situation.</p>
          <p className="mt-4 text-sm text-muted leading-relaxed">
            Die gesetzliche Grundlage ist das{" "}
            <a
              href="https://www.gesetze-im-internet.de/sgb_11/"
              className="font-semibold text-brand-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Elfte Buch Sozialgesetzbuch
            </a>
            . Einen verständlichen Überblick gibt der{" "}
            <a
              href="https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege"
              className="font-semibold text-brand-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Online-Ratgeber Pflege des Bundesgesundheitsministeriums
            </a>
            . Allgemeine Fragen beantwortet auch das{" "}
            <a
              href="https://www.bundesgesundheitsministerium.de/service/buergertelefon"
              className="font-semibold text-brand-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Bürgertelefon des Bundesgesundheitsministeriums
            </a>
            . Wenn Sie den Antrag nicht allein stellen möchten, können wir{" "}
            <a href="#kontakt" className="font-semibold text-brand-primary hover:underline">
              den Antrag gemeinsam vorbereiten
            </a>
            .
          </p>
        </Container>
      </Section>


      {/* Vertrauen – Bildkarten */}
      <Section className="bg-blue-section">
        <Container>
          <h2 className="text-2xl sm:text-3xl font-semibold text-text mb-4">
            Was uns wichtig ist
          </h2>
          <p className="text-base text-muted max-w-2xl mb-8">
            Vor Ort am Tegernsee: erfahren, mit dem Blick für das Wesentliche – Sie und Ihr Wohlbefinden.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustBadges.map((badge) => (
              <TrustBadgeCard key={badge.label} badge={badge} />
            ))}
          </div>
        </Container>
      </Section>

      <Section id="auf-einen-blick" className="bg-blue-section">
        <Container className="max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-semibold text-text">
            Auf einen Blick
          </h2>
          <p className="mt-3 text-base text-muted leading-relaxed">
            Das Bayerische Pflegewerk ist ein ambulanter Pflegedienst. Das Büro liegt am Lindenplatz 10 in 83707 Bad Wiessee. Wir kommen zu Ihnen nach Hause: in Bad Wiessee, in Tegernsee, im Tegernseer Tal und im Landkreis Miesbach.
          </p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold text-text">Anbieter</dt>
              <dd className="mt-1 text-sm text-muted">
                Bayerisches Pflegewerk GmbH, gegründet am 1. Februar 2025 von Franz Kleber. Die{" "}
                <a href="/impressum" className="font-semibold text-brand-primary hover:underline">
                  Anbieterangaben im Impressum
                </a>{" "}
                nennen die weiteren Pflichtangaben.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-text">Leistungen zuhause</dt>
              <dd className="mt-1 text-sm text-muted">
                Grundpflege, ärztlich verordnete Pflege, Beratung und Hauswirtschaft.{" "}
                <a href="#leistungen" className="font-semibold text-brand-primary hover:underline">
                  Die vier Leistungen im Einzelnen
                </a>
                .
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-text">Erreichbarkeit</dt>
              <dd className="mt-1 text-sm text-muted">
                {office.openingHours}. Sie können{" "}
                <a href={`tel:${contact.phone}`} className="font-semibold text-brand-primary hover:underline">
                  unter {contact.phone} anrufen
                </a>{" "}
                oder{" "}
                <a href={`mailto:${contact.email}`} className="font-semibold text-brand-primary hover:underline">
                  an {contact.email} schreiben
                </a>
                .
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-text">Büro</dt>
              <dd className="mt-1 text-sm text-muted">
                {office.street}, {office.postalCode} {office.city}.{" "}
                <a
                  href={mapsUrl}
                  className="font-semibold text-brand-primary hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Büro am Lindenplatz in Google Maps öffnen
                </a>
                . Für ein Gespräch können Sie einen{" "}
                <a href="#kontakt" className="font-semibold text-brand-primary hover:underline">
                  Termin zur Beratung vereinbaren
                </a>
                .
              </dd>
            </div>
          </dl>
        </Container>
      </Section>

      {/* FAQ – Sätze statt Stichworte */}
      <Section id="faq" className="bg-blue-section">
        <Container>
          <h2 className="text-2xl sm:text-3xl font-semibold text-text mb-3">
            Häufige Fragen
          </h2>
          <p className="text-base text-muted max-w-2xl mb-8 leading-relaxed">
            Hier finden Sie Antworten auf typische Fragen. Gern klären wir Details im persönlichen Gespräch.
          </p>
          <FAQSection />
        </Container>
      </Section>

      {/* Kontakt – Bad Wiessee / Tegernsee */}
      <Section id="kontakt" className="bg-blue-section">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] items-start">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold text-text">
              Sprechen wir über Ihre Situation
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Wir sind für Sie da – in Bad Wiessee, am Tegernsee und in der Region. Eine kurze Nachricht oder ein Anruf reicht; wir melden uns zuverlässig zurück und nehmen uns Zeit für Ihre Fragen.
            </p>
            <div className="mt-4 space-y-2 text-sm sm:text-base">
              <p className="text-sm font-semibold text-text uppercase tracking-[0.18em]">
                Telefon
              </p>
              <p className="text-2xl font-semibold text-brand-primary">
                <a href={`tel:${contact.phone}`}>{contact.phone}</a>
              </p>
              <p className="mt-4 text-sm font-semibold text-text uppercase tracking-[0.18em]">
                Erreichbarkeit
              </p>
              <p className="text-sm text-muted">{contact.openingHours}</p>
              <p className="mt-4 text-sm font-semibold text-text uppercase tracking-[0.18em]">
                E-Mail
              </p>
              <p className="text-sm text-brand-primary">
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
              <p className="mt-4 text-xs text-muted">{contact.notice}</p>
            </div>
          </div>
          <div className="space-y-3">
            <p className="text-sm text-muted">
              Sie können uns auch direkt anrufen:{" "}
              <a href={`tel:${contact.phone}`} className="font-semibold text-brand-primary hover:underline">
                {contact.phone}
              </a>
            </p>
            <ContactForm />
          </div>
        </Container>
      </Section>
    </>
  );
}

