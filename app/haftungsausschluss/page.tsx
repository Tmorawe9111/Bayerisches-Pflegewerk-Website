import { Section } from "@/components/Section";
import { Container } from "@/components/Container";

export default function HaftungsausschlussPage() {
  return (
    <Section>
      <Container className="prose prose-neutral max-w-none prose-headings:font-semibold prose-p:text-sm sm:prose-p:text-base">
        <h1>Haftungsausschluss (Platzhalter)</h1>
        <p>
          Die nachstehenden Hinweise stellen einen Platzhalter dar und werden später
          durch Ihre individuelle Formulierung ersetzt.
        </p>
        <h2>Inhalt des Onlineangebots</h2>
        <p>
          Die bereitgestellten Informationen wurden mit großer Sorgfalt erstellt. Eine
          Gewähr für die Vollständigkeit, Richtigkeit und Aktualität kann dennoch nicht
          übernommen werden.
        </p>
        <h2>Verweise und Links</h2>
        <p>
          Für Inhalte externer Websites, auf die wir verlinken, übernehmen wir keine
          Haftung. Für den Inhalt der verlinkten Seiten sind ausschließlich deren
          Betreiber verantwortlich.
        </p>
      </Container>
    </Section>
  );
}

