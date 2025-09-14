import { FileText } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "AGB | Sprick IT",
  description: "Allgemeine Geschäftsbedingungen der Sprick IT",
}

export default function AGBPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
                <FileText className="h-4 w-4 inline-block mr-1" />
                AGB
              </div>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Allgemeine Geschäftsbedingungen</h1>
              <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mx-auto">
                Gültig ab 14. Mai 2024
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-gray-800">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="mx-auto max-w-3xl space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">1. Allgemeine Bestimmungen</h2>
              <div className="pl-4 space-y-2">
                <p>
                  1.1 Die nachfolgenden Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge zwischen der
                  Sprick IT, Schuhstr. 21, 32657 Lemgo und
                  ihren Kunden.
                </p>
                <p>
                  1.2 Abweichende Bedingungen des Kunden werden nicht anerkannt, es sei denn, Sprick IT stimmt ihrer
                  Geltung ausdrücklich schriftlich zu.
                </p>
                <p>
                  1.3 Diese AGB gelten auch für alle zukünftigen Geschäfte mit dem Kunden, ohne dass es eines erneuten
                  Hinweises bedarf.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">2. Vertragsschluss</h2>
              <div className="pl-4 space-y-2">
                <p>
                  2.1 Angebote von Sprick IT sind freibleibend und unverbindlich, sofern sie nicht ausdrücklich als
                  verbindlich gekennzeichnet sind.
                </p>
                <p>
                  2.2 Ein Vertrag kommt erst durch die schriftliche Auftragsbestätigung von Sprick IT oder durch die
                  Ausführung der Leistung zustande.
                </p>
                <p>
                  2.3 Änderungen, Ergänzungen und Nebenabreden bedürfen zu ihrer Wirksamkeit der Schriftform. Dies gilt
                  auch für die Aufhebung des Schriftformerfordernisses.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">3. Leistungsumfang</h2>
              <div className="pl-4 space-y-2">
                <p>
                  3.1 Der Umfang der von Sprick IT zu erbringenden Leistungen ergibt sich aus dem Vertrag, der
                  Auftragsbestätigung oder dem Angebot.
                </p>
                <p>
                  3.2 Sprick IT ist berechtigt, die vereinbarten Leistungen zu ändern oder von ihnen abzuweichen, wenn
                  die Änderung oder Abweichung unter Berücksichtigung der Interessen von Sprick IT für den Kunden
                  zumutbar ist.
                </p>
                <p>
                  3.3 Sprick IT ist berechtigt, zur Erfüllung der vertraglichen Verpflichtungen Dritte als
                  Erfüllungsgehilfen einzusetzen.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">4. Mitwirkungspflichten des Kunden</h2>
              <div className="pl-4 space-y-2">
                <p>
                  4.1 Der Kunde ist verpflichtet, Sprick IT bei der Erbringung der vereinbarten Leistungen angemessen zu
                  unterstützen.
                </p>
                <p>
                  4.2 Der Kunde stellt Sprick IT alle für die Durchführung der Leistungen erforderlichen Informationen,
                  Daten und Unterlagen rechtzeitig und vollständig zur Verfügung.
                </p>
                <p>
                  4.3 Der Kunde benennt einen Ansprechpartner, der für die Koordination der Zusammenarbeit
                  verantwortlich ist und befugt ist, verbindliche Erklärungen abzugeben und entgegenzunehmen.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">5. Vergütung und Zahlungsbedingungen</h2>
              <div className="pl-4 space-y-2">
                <p>
                  5.1 Die Vergütung richtet sich nach den im Vertrag, in der Auftragsbestätigung oder im Angebot
                  genannten Preisen. Alle Preise verstehen sich zuzüglich der gesetzlichen Umsatzsteuer.
                </p>
                <p>5.2 Rechnungen sind innerhalb von 14 Tagen nach Rechnungsstellung ohne Abzug zur Zahlung fällig.</p>
                <p>
                  5.3 Bei Zahlungsverzug ist Sprick IT berechtigt, Verzugszinsen in Höhe von 9 Prozentpunkten über dem
                  Basiszinssatz zu berechnen. Die Geltendmachung eines weiteren Verzugsschadens bleibt vorbehalten.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">6. Lieferfristen und Termine</h2>
              <div className="pl-4 space-y-2">
                <p>
                  6.1 Lieferfristen und Termine sind nur verbindlich, wenn sie von Sprick IT ausdrücklich als
                  verbindlich bestätigt wurden.
                </p>
                <p>
                  6.2 Die Einhaltung von Lieferfristen und Terminen setzt die rechtzeitige und ordnungsgemäße Erfüllung
                  der Mitwirkungspflichten des Kunden voraus.
                </p>
                <p>
                  6.3 Höhere Gewalt und andere von Sprick IT nicht zu vertretende Ereignisse, die eine reibungslose
                  Abwicklung des Auftrags gefährden, berechtigen Sprick IT, die Lieferfristen und Termine angemessen zu
                  verlängern.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">7. Abnahme</h2>
              <div className="pl-4 space-y-2">
                <p>
                  7.1 Soweit eine Abnahme vereinbart ist, hat der Kunde die von Sprick IT erbrachten Leistungen
                  unverzüglich zu prüfen und abzunehmen, sofern sie den vertraglichen Anforderungen entsprechen.
                </p>
                <p>7.2 Unwesentliche Mängel berechtigen den Kunden nicht zur Verweigerung der Abnahme.</p>
                <p>
                  7.3 Die Abnahme gilt als erfolgt, wenn der Kunde die Leistungen nicht innerhalb von 14 Tagen nach
                  Bereitstellung abnimmt oder wenn der Kunde die Leistungen produktiv nutzt.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">8. Gewährleistung</h2>
              <div className="pl-4 space-y-2">
                <p>
                  8.1 Sprick IT gewährleistet, dass die erbrachten Leistungen den vertraglichen Vereinbarungen
                  entsprechen und frei von Mängeln sind, die ihren Wert oder ihre Tauglichkeit zu dem gewöhnlichen oder
                  nach dem Vertrag vorausgesetzten Gebrauch aufheben oder mindern.
                </p>
                <p>
                  8.2 Der Kunde hat Mängel unverzüglich nach ihrer Entdeckung schriftlich zu rügen. Die Rüge hat eine
                  möglichst detaillierte Beschreibung des Mangels zu enthalten.
                </p>
                <p>
                  8.3 Sprick IT hat das Recht, Mängel nach eigener Wahl durch Nachbesserung oder Ersatzlieferung zu
                  beseitigen. Schlägt die Nacherfüllung fehl, kann der Kunde die Vergütung mindern oder vom Vertrag
                  zurücktreten.
                </p>
                <p>8.4 Die Gewährleistungsfrist beträgt 12 Monate ab Abnahme oder Lieferung.</p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">9. Haftung</h2>
              <div className="pl-4 space-y-2">
                <p>
                  9.1 Sprick IT haftet unbeschränkt für Schäden aus der Verletzung des Lebens, des Körpers oder der
                  Gesundheit, die auf einer vorsätzlichen oder fahrlässigen Pflichtverletzung von Sprick IT, ihren
                  gesetzlichen Vertretern oder Erfüllungsgehilfen beruhen.
                </p>
                <p>
                  9.2 Für sonstige Schäden haftet Sprick IT nur, wenn sie auf einer vorsätzlichen oder grob fahrlässigen
                  Pflichtverletzung von Sprick IT, ihren gesetzlichen Vertretern oder Erfüllungsgehilfen beruhen.
                </p>
                <p>
                  9.3 Die Haftung für leichte Fahrlässigkeit ist ausgeschlossen, es sei denn, es werden
                  vertragswesentliche Pflichten verletzt. In diesem Fall ist die Haftung auf den vorhersehbaren,
                  vertragstypischen Schaden begrenzt.
                </p>
                <p>9.4 Die Haftung nach dem Produkthaftungsgesetz bleibt unberührt.</p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">10. Eigentumsvorbehalt und Nutzungsrechte</h2>
              <div className="pl-4 space-y-2">
                <p>
                  10.1 Sprick IT behält sich das Eigentum an gelieferten Waren bis zur vollständigen Bezahlung aller
                  Forderungen aus der Geschäftsverbindung vor.
                </p>
                <p>
                  10.2 An den von Sprick IT erstellten Werken, insbesondere Software, Konzepten, Dokumentationen und
                  Berichten, räumt Sprick IT dem Kunden mit vollständiger Bezahlung der vereinbarten Vergütung ein
                  einfaches, nicht ausschließliches, nicht übertragbares Nutzungsrecht ein, soweit nicht ausdrücklich
                  etwas anderes vereinbart wurde.
                </p>
                <p>
                  10.3 Der Kunde ist nicht berechtigt, die von Sprick IT erstellten Werke zu bearbeiten, zu verändern
                  oder zu vervielfältigen, es sei denn, dies ist ausdrücklich vereinbart oder gesetzlich zulässig.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">11. Geheimhaltung und Datenschutz</h2>
              <div className="pl-4 space-y-2">
                <p>
                  11.1 Die Parteien verpflichten sich, alle im Rahmen der Zusammenarbeit erlangten vertraulichen
                  Informationen geheim zu halten und nur für die Zwecke des Vertrages zu verwenden.
                </p>
                <p>
                  11.2 Vertrauliche Informationen sind alle Informationen, die als vertraulich gekennzeichnet sind oder
                  deren Vertraulichkeit sich aus den Umständen ergibt.
                </p>
                <p>
                  11.3 Die Geheimhaltungspflicht gilt nicht für Informationen, die allgemein bekannt sind oder ohne
                  Verschulden der empfangenden Partei allgemein bekannt werden, die der empfangenden Partei bereits vor
                  der Mitteilung bekannt waren oder die von Dritten ohne Verletzung einer Geheimhaltungspflicht
                  mitgeteilt wurden.
                </p>
                <p>
                  11.4 Sprick IT verarbeitet personenbezogene Daten des Kunden gemäß den geltenden
                  Datenschutzbestimmungen. Weitere Informationen zum Datenschutz finden sich in der Datenschutzerklärung
                  von Sprick IT.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">12. Kündigung</h2>
              <div className="pl-4 space-y-2">
                <p>
                  12.1 Verträge mit unbestimmter Laufzeit können von beiden Parteien mit einer Frist von drei Monaten
                  zum Ende eines Kalendermonats gekündigt werden.
                </p>
                <p>12.2 Das Recht zur außerordentlichen Kündigung aus wichtigem Grund bleibt unberührt.</p>
                <p>12.3 Kündigungen bedürfen der Schriftform.</p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">13. Schlussbestimmungen</h2>
              <div className="pl-4 space-y-2">
                <p>13.1 Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts.</p>
                <p>
                  13.2 Erfüllungsort und ausschließlicher Gerichtsstand für alle Streitigkeiten aus oder im Zusammenhang
                  mit diesem Vertrag ist der Sitz von Sprick IT, sofern der Kunde Kaufmann, juristische Person des
                  öffentlichen Rechts oder öffentlich-rechtliches Sondervermögen ist.
                </p>
                <p>
                  13.3 Sollten einzelne Bestimmungen dieser AGB unwirksam sein oder werden, so wird dadurch die
                  Wirksamkeit der übrigen Bestimmungen nicht berührt. Die Parteien verpflichten sich, unwirksame
                  Bestimmungen durch wirksame Regelungen zu ersetzen, die dem wirtschaftlichen Zweck der unwirksamen
                  Bestimmung möglichst nahekommen.
                </p>
                <p>
                  13.4 Änderungen und Ergänzungen dieser AGB bedürfen der Schriftform. Dies gilt auch für die Änderung
                  dieser Schriftformklausel.
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 mt-8">Stand: 14. Mai 2024</p>
          </div>
        </div>
      </section>
    </div>
  )
}
