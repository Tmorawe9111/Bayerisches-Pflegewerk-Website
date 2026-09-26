import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { Breadcrumbs } from "@/components/Breadcrumbs";

import { siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzerklärung der Bayerisches Pflegewerk GmbH.",
  robots: { index: false, follow: true },
  alternates: { canonical: `${siteUrl}/datenschutz` },
};

export default function DatenschutzPage() {
  return (
    <Section>
      <Container className="prose prose-neutral max-w-none prose-headings:font-semibold prose-h1:text-3xl sm:prose-h1:text-4xl prose-h1:mb-4 prose-h2:mt-8 prose-h2:text-2xl prose-h3:mt-6 prose-h3:text-xl prose-p:text-sm sm:prose-p:text-base prose-a:text-brand-primary prose-a:no-underline hover:prose-a:underline">
        <Breadcrumbs
          items={[
            { label: "Startseite", href: "/" },
            { label: "Datenschutz", href: "/datenschutz" },
          ]}
        />
        <h1>Datenschutzerklärung</h1>

        <h2>I. Name und Anschrift des Verantwortlichen</h2>
        <p>Anbieter dieser Internetpräsenz ist:</p>
        <p>
          <strong>Bayerisches Pflegewerk GmbH</strong>
          <br />
          Zieblandstraße 3
          <br />
          80799 München
          <br />
          Deutschland
        </p>
        <p>
          Telefon: 08022-915982-0
          <br />
          Telefax: 08022-915982-9
          <br />
          Internetseite: <a href="https://www.baypw.de">www.baypw.de</a>
          <br />
          E-Mail: <a href="mailto:info@baypw.de">info@baypw.de</a>
        </p>

        <p>
          Redaktionsverantwortlich für die Internetpräsenz ist
          <br />
          <strong>Franz Kleber</strong>.
        </p>

        <h2>II. Name und Anschrift des Datenschutzbeauftragten</h2>
        <p>Datenschutzbeauftragter der Bayerisches Pflegewerk GmbH ist:</p>
        <p>
          <strong>Franz Kleber</strong>
          <br />
          Zieblandstraße 3
          <br />
          80799 München
          <br />
          Deutschland
        </p>
        <p>
          E-Mail: <a href="mailto:kleber@baypw.de">kleber@baypw.de</a>
        </p>

        <h2>III. Allgemeines zur Datenverarbeitung</h2>
        <h3>Umfang der Verarbeitung personenbezogener Daten</h3>
        <p>
          Wir erheben und verwenden personenbezogene Daten unserer Nutzer grundsätzlich
          nur, soweit dies zur Bereitstellung einer funktionsfähigen Website sowie
          unserer Inhalte und Leistungen erforderlich ist. Die Erhebung und Verwendung
          personenbezogener Daten erfolgt regelmäßig nur nach Einwilligung der
          betroffenen Person, es sei denn, eine vorherige Einwilligung ist aus
          tatsächlichen Gründen nicht möglich und die Verarbeitung ist gesetzlich
          erlaubt.
        </p>

        <h3>Rechtsgrundlagen der Verarbeitung</h3>
        <p>
          Je nach Zweck stützen wir die Verarbeitung Ihrer personenbezogenen Daten auf
          folgende Rechtsgrundlagen:
        </p>
        <ul>
          <li>Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO),</li>
          <li>die Vertragserfüllung oder vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO),</li>
          <li>unsere rechtliche Verpflichtung (Art. 6 Abs. 1 lit. c DSGVO),</li>
          <li>
            oder unser berechtigtes Interesse bzw. das eines Dritten (Art. 6 Abs. 1 lit. f
            DSGVO), sofern Ihre Interessen oder Grundrechte nicht überwiegen.
          </li>
        </ul>

        <h3>Datenlöschung und Speicherdauer</h3>
        <p>
          Personenbezogene Daten werden gelöscht oder gesperrt, sobald der Zweck der
          Speicherung entfällt. Eine Speicherung kann darüber hinaus erfolgen, wenn
          gesetzliche Aufbewahrungsfristen (z.&nbsp;B. nach Handels- oder
          Steuerrecht) entgegenstehen. In diesen Fällen speichern wir Ihre Daten
          grundsätzlich bis zum Ablauf der jeweiligen Fristen, regelmäßig bis zu 10
          Jahre.
        </p>

        <h2>IV. Bereitstellung der Website und Erstellung von Logfiles</h2>
        <h3>Beschreibung und Umfang der Datenverarbeitung</h3>
        <p>
          Bei jedem Aufruf unserer Internetseite erfasst unser System automatisiert
          Daten und Informationen vom Computersystem des aufrufenden Rechners. Erfasst
          werden u.&nbsp;a.:
        </p>
        <ul>
          <li>Browsertyp und Browserversion,</li>
          <li>verwendetes Betriebssystem,</li>
          <li>Internet-Service-Provider des Nutzers,</li>
          <li>IP-Adresse des Nutzers,</li>
          <li>Datum und Uhrzeit des Zugriffs,</li>
          <li>verweisende Website (Referrer-URL),</li>
          <li>aufgerufene Unterseiten.</li>
        </ul>
        <p>
          Die Daten werden in Logfiles gespeichert. Eine Zuordnung zu einer bestimmten
          Person findet in der Regel nicht statt.
        </p>
        <p>
          Die vorübergehende Speicherung der IP-Adresse ist notwendig, um die
          Auslieferung der Website an den Rechner des Nutzers zu ermöglichen. Die
          Daten werden bis zum Ende der jeweiligen Sitzung gespeichert und danach
          automatisch gelöscht. Da diese Daten für den Betrieb der Website zwingend
          erforderlich sind, besteht insoweit keine Widerspruchsmöglichkeit.
        </p>

        <h2>V. Kontaktaufnahme (Kontaktformular und E-Mail)</h2>
        <p>
          Auf unserer Website stellen wir ein Kontaktformular bereit. Bei Nutzung des
          Formulars verarbeiten wir die von Ihnen eingegebenen Daten (z.&nbsp;B. Name,
          Telefonnummer, Nachricht) sowie Datum und Uhrzeit der Anfrage. Alternativ
          können Sie uns per E-Mail kontaktieren.
        </p>
        <p>
          Die Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage und für den Fall
          von Anschlussfragen genutzt und nicht ohne Ihre Einwilligung an Dritte
          weitergegeben.
        </p>
        <p>
          Rechtsgrundlage ist je nach Konstellation Ihre Einwilligung (Art. 6 Abs. 1
          lit. a DSGVO) oder die Durchführung vorvertraglicher Maßnahmen bzw.
          Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO). Wir löschen die Daten, sobald
          Ihre Anfrage abschließend bearbeitet ist und keine gesetzlichen
          Aufbewahrungspflichten entgegenstehen.
        </p>

        <h2>VI. Cookies</h2>
        <p>
          Unsere Website kann Cookies verwenden. Cookies sind Textdateien, die auf
          Ihrem Endgerät gespeichert werden und Informationen enthalten, um
          Webseitenbesuche nutzerfreundlicher zu gestalten (z.&nbsp;B. für
          Spracheinstellungen oder Formularinhalte).
        </p>
        <p>
          Sie können die Speicherung von Cookies jederzeit über die Einstellungen Ihres
          Browsers verhindern und bereits gespeicherte Cookies löschen. Bitte beachten
          Sie, dass bei Deaktivierung von Cookies gegebenenfalls nicht mehr alle
          Funktionen dieser Website vollumfänglich genutzt werden können.
        </p>

        <h2>VII. SSL-/TLS-Verschlüsselung</h2>
        <p>
          Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung
          vertraulicher Inhalte (z.&nbsp;B. Anfragen über das Kontaktformular) eine
          SSL-/TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie an
          „https://“ in der Adresszeile sowie am Schloss-Symbol im Browser. Daten, die
          Sie an uns übermitteln, können bei aktiver Verschlüsselung nicht von Dritten
          mitgelesen werden.
        </p>

        <h2>VIII. Statistische Auswertungen / Server-Statistiken</h2>
        <p>
          Zur technischen Auswertung und zur Verbesserung unseres Angebots können wir
          Server-Statistiken auswerten, die auf Grundlage der oben genannten Logfiles
          erstellt werden. Eine personalisierte Auswertung erfolgt nicht; die Daten
          werden ausschließlich in anonymisierter oder pseudonymisierter Form genutzt.
        </p>

        <h2>IX. Seite teilen</h2>
        <p>
          Am Ende der Seiten finden Sie Schaltflächen, mit denen Sie die Adresse
          dieser Website per WhatsApp, Facebook, LinkedIn, Xing, X oder E-Mail
          weiterleiten oder den Link kopieren können. Es sind keine
          Social-Media-Plugins eingebunden und es werden keine Daten an diese
          Dienste übertragen, solange Sie eine Schaltfläche nicht anklicken.
          Erst der Klick öffnet die Seite des jeweiligen Anbieters. Dafür gelten
          die Datenschutzhinweise dieses Anbieters. Der Link „Facebook-Seite des
          Pflegewerks“ führt auf unser öffentliches Profil und setzt ebenfalls
          erst nach dem Klick eine Verbindung zu Facebook.
        </p>

        <h2>X. Rechte der betroffenen Person</h2>
        <p>
          Als betroffene Person stehen Ihnen folgende Rechte zu:
        </p>
        <ul>
          <li>
            <strong>Auskunft</strong> über die zu Ihrer Person gespeicherten Daten sowie
            deren Herkunft, Empfänger und den Zweck der Verarbeitung,
          </li>
          <li>
            <strong>Berichtigung</strong> unrichtiger oder Vervollständigung unvollständiger
            Daten,
          </li>
          <li>
            <strong>Löschung</strong> Ihrer gespeicherten personenbezogenen Daten, soweit
            keine gesetzlichen Aufbewahrungspflichten entgegenstehen,
          </li>
          <li>
            <strong>Einschränkung der Verarbeitung</strong> unter den Voraussetzungen des
            Art. 18 DSGVO,
          </li>
          <li>
            <strong>Widerspruch</strong> gegen die Verarbeitung Ihrer Daten, sofern diese auf
            Grundlage von Art. 6 Abs. 1 lit. e oder f DSGVO erfolgt,
          </li>
          <li>
            <strong>Datenübertragbarkeit</strong> (Art. 20 DSGVO), d.&nbsp;h. das Recht, Daten in
            einem strukturierten, gängigen und maschinenlesbaren Format zu erhalten,
          </li>
          <li>
            <strong>Beschwerderecht</strong> bei einer Aufsichtsbehörde, wenn Sie der Ansicht
            sind, dass die Verarbeitung Ihrer personenbezogenen Daten gegen das
            Datenschutzrecht verstößt.
          </li>
        </ul>

        <p>
          Sofern eine Verarbeitung auf Ihrer Einwilligung beruht, können Sie diese
          jederzeit mit Wirkung für die Zukunft widerrufen. Die Rechtmäßigkeit der bis
          zum Widerruf erfolgten Verarbeitung bleibt hiervon unberührt.
        </p>
      </Container>
    </Section>
  );
}

