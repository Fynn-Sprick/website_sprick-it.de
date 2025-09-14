import type { Metadata } from "next"
import { CookiePolicy } from "./cookie-policy"

export const metadata: Metadata = {
  title: "Datenschutz | Sprick IT",
  description: "Informationen zum Datenschutz bei Sprick IT",
}

export default function DatenschutzPage() {
  return (
    <div className="container py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">Datenschutzerklärung</h1>

      <div className="prose dark:prose-invert max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">1. Allgemeine Informationen</h2>
          <p>
            Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. In dieser Datenschutzerklärung
            informieren wir Sie über die wichtigsten Aspekte der Datenverarbeitung im Rahmen unserer Website.
          </p>
          <p className="mt-2">
            <strong>Verantwortlicher im Sinne der DSGVO:</strong>
            <br />
            Sprick IT
            <br />
            Schuhstr. 21
            <br />
            32657 Lemgo
            <br />
            Deutschland
          </p>
          <p className="mt-2">
            <strong>Kontakt:</strong>
            <br />
            Telefon: 0160-94481929
            <br />
            E-Mail: info@sprick-it.de
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">2. Erhebung und Verarbeitung personenbezogener Daten</h2>
          <p>
            Wir erheben personenbezogene Daten, wenn Sie uns diese im Rahmen Ihrer Bestellung oder bei einer
            Kontaktaufnahme mit uns freiwillig mitteilen. Welche Daten erhoben werden, ist aus den jeweiligen
            Eingabeformularen ersichtlich. Wir verwenden die von Ihnen mitgeteilten Daten zur Vertragsabwicklung und
            Bearbeitung Ihrer Anfragen.
          </p>
          <p className="mt-2">
            Nach vollständiger Abwicklung des Vertrages werden Ihre Daten für die weitere Verwendung gesperrt und nach
            Ablauf der steuer- und handelsrechtlichen Aufbewahrungsfristen gelöscht, sofern Sie nicht ausdrücklich in
            eine weitere Nutzung Ihrer Daten eingewilligt haben.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">3. Weitergabe personenbezogener Daten</h2>
          <p>
            Eine Weitergabe Ihrer Daten erfolgt an das mit der Lieferung beauftragte Versandunternehmen, soweit dies zur
            Lieferung bestellter Waren erforderlich ist. Zur Abwicklung von Zahlungen geben wir Ihre Zahlungsdaten an
            das mit der Zahlung beauftragte Kreditinstitut weiter.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">4. Einsatz von Cookies</h2>
          <p>
            Unsere Website verwendet Cookies. Cookies sind kleine Textdateien, die im Internetbrowser des Besuchers
            gespeichert werden und zur Wiedererkennung des Internetbrowsers dienen.
          </p>
          <p className="mt-2">
            Detaillierte Informationen zu den von uns verwendeten Cookies finden Sie in unserer Cookie-Richtlinie unten.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">5. Ihre Rechte</h2>
          <p>Sie haben das Recht:</p>
          <ul className="list-disc pl-6 mt-2">
            <li>gemäß Art. 15 DSGVO Auskunft über Ihre von uns verarbeiteten personenbezogenen Daten zu verlangen;</li>
            <li>
              gemäß Art. 16 DSGVO unverzüglich die Berichtigung unrichtiger oder Vervollständigung Ihrer bei uns
              gespeicherten personenbezogenen Daten zu verlangen;
            </li>
            <li>gemäß Art. 17 DSGVO die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen;</li>
            <li>gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen;</li>
            <li>
              gemäß Art. 20 DSGVO Ihre personenbezogenen Daten, die Sie uns bereitgestellt haben, in einem
              strukturierten, gängigen und maschinenlesebaren Format zu erhalten oder die Übermittlung an einen anderen
              Verantwortlichen zu verlangen;
            </li>
            <li>gemäß Art. 21 DSGVO Widerspruch gegen die Verarbeitung Ihrer personenbezogenen Daten einzulegen;</li>
            <li>gemäß Art. 77 DSGVO sich bei einer Aufsichtsbehörde zu beschweren.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">6. Änderungen dieser Datenschutzerklärung</h2>
          <p>
            Wir behalten uns das Recht vor, diese Datenschutzerklärung jederzeit unter Beachtung der geltenden
            Datenschutzvorschriften zu ändern.
          </p>
        </section>

        <p className="text-sm text-gray-600 dark:text-gray-400 mt-8 mb-12">Stand: 15. Juli 2025</p>

        <hr className="my-12" />

        <CookiePolicy />
      </div>
    </div>
  )
}
