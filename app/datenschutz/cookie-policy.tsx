"use client"

import { Button } from "@/components/ui/button"
import { cookieData } from "@/lib/cookie-data"
import type { CookieCategory } from "@/types/cookie-consent"

export function CookiePolicy() {
  const categories: CookieCategory[] = ["essential", "functional", "analytics", "marketing"]

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-bold mb-4">Cookie-Richtlinie</h2>
        <p className="mb-4">
          Diese Cookie-Richtlinie erklärt, wie Sprick IT („wir", „uns" oder „unser") Cookies und ähnliche
          Technologien verwendet, um Sie zu erkennen, wenn Sie unsere Website besuchen. Sie erklärt, was diese
          Technologien sind und warum wir sie verwenden, sowie Ihre Rechte zur Kontrolle unserer Verwendung dieser
          Technologien.
        </p>
        <p>
          Diese Richtlinie sollte in Verbindung mit unserer Datenschutzerklärung gelesen werden, die weitere
          Informationen darüber enthält, wie wir Ihre personenbezogenen Daten verwenden.
        </p>
      </section>

      <section>
        <h3 className="text-xl font-bold mb-3">Was sind Cookies?</h3>
        <p>
          Cookies sind kleine Datendateien, die auf Ihrem Computer oder mobilen Gerät platziert werden, wenn Sie eine
          Website besuchen. Cookies werden weithin verwendet, um Websites zu ermöglichen, effizienter zu arbeiten, sowie
          um Informationen bereitzustellen.
        </p>
        <p className="mt-2">
          Cookies, die von der Website, die Sie besuchen, gesetzt werden, werden als „Erstanbieter-Cookies" bezeichnet.
          Cookies, die von anderen Parteien als dem Betreiber der Website gesetzt werden, werden als
          „Drittanbieter-Cookies" bezeichnet. Drittanbieter-Cookies ermöglichen Funktionen oder Funktionalitäten von
          Dritten auf oder über die Website (z.B. Werbung, interaktive Inhalte und Analyse).
        </p>
      </section>

      <section>
        <h3 className="text-xl font-bold mb-3">Warum verwenden wir Cookies?</h3>
        <p>
          Wir verwenden Erstanbieter- und Drittanbieter-Cookies aus verschiedenen Gründen. Einige Cookies sind
          erforderlich aus technischen Gründen, damit unsere Website funktioniert, und wir bezeichnen diese als
          „essentielle" Cookies. Andere Cookies ermöglichen es uns, die Nutzung und Leistung unserer Website zu
          verfolgen und zu analysieren, um Ihre Erfahrung zu verbessern. Dritte stellen Cookies über unsere Website für
          Werbung, Analyse und andere Zwecke bereit.
        </p>
      </section>

      <section>
        <h3 className="text-xl font-bold mb-3">Arten von Cookies, die wir verwenden</h3>

        {categories.map((category) => (
          <div key={category} className="mb-6">
            <h4 className="text-lg font-semibold mb-2">{getCategoryTitle(category)}</h4>
            <p className="mb-3">{getCategoryDescription(category)}</p>

            <div className="border rounded-md overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Anbieter
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Zweck
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Ablauf
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Typ
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                  {cookieData
                    .filter((cookie) => cookie.category === category)
                    .map((cookie, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="px-4 py-2 text-sm">{cookie.name}</td>
                        <td className="px-4 py-2 text-sm">{cookie.provider}</td>
                        <td className="px-4 py-2 text-sm">{cookie.purpose}</td>
                        <td className="px-4 py-2 text-sm">{cookie.expiry}</td>
                        <td className="px-4 py-2 text-sm">{cookie.type}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </section>

      <section>
        <h3 className="text-xl font-bold mb-3">Wie kann ich meine Cookie-Einstellungen kontrollieren?</h3>
        <p>
          Sie haben das Recht zu entscheiden, ob Sie Cookies akzeptieren oder ablehnen möchten. Sie können Ihre
          Cookie-Einstellungen jederzeit ändern, indem Sie auf die Schaltfläche „Cookie-Einstellungen" klicken, die sich
          in der rechten unteren Ecke unserer Website befindet.
        </p>
        <p className="mt-2">
          Darüber hinaus können die meisten Werbenetze Ihnen die Möglichkeit geben, gezielte Werbung abzulehnen. Wenn
          Sie mehr Informationen wünschen, besuchen Sie bitte{" "}
          <a href="http://www.aboutads.info/choices/" className="text-blue-600 hover:underline">
            http://www.aboutads.info/choices/
          </a>{" "}
          oder
          <a href="http://www.youronlinechoices.com" className="text-blue-600 hover:underline">
            http://www.youronlinechoices.com
          </a>
          .
        </p>
      </section>

      <section>
        <h3 className="text-xl font-bold mb-3">Wie oft werden wir diese Cookie-Richtlinie aktualisieren?</h3>
        <p>
          Wir können diese Cookie-Richtlinie von Zeit zu Zeit aktualisieren, um beispielsweise Änderungen an den von uns
          verwendeten Cookies oder aus anderen betrieblichen, rechtlichen oder regulatorischen Gründen widerzuspiegeln.
          Bitte besuchen Sie diese Cookie-Richtlinie daher regelmäßig, um über unsere Verwendung von Cookies und
          verwandten Technologien informiert zu bleiben.
        </p>
        <p className="mt-2">Das Datum am Ende dieser Cookie-Richtlinie gibt an, wann sie zuletzt aktualisiert wurde.</p>
      </section>

      <section>
        <h3 className="text-xl font-bold mb-3">Wo kann ich weitere Informationen erhalten?</h3>
        <p>
          Wenn Sie Fragen zu unserer Verwendung von Cookies oder anderen Technologien haben, senden Sie bitte eine
          E-Mail an {" "}
          <a href="mailto:datenschutz@sprick-it.de" className="text-blue-600 hover:underline">
             datenschutz@sprick-it.de
          </a>{" "}
          oder nutzen Sie die Kontaktmöglichkeiten auf unserer Website.
        </p>
      </section>

      <p className="text-sm text-gray-600 dark:text-gray-400 mt-8">Letzte Aktualisierung: 15. Juli 2025</p>

      <div className="mt-8 flex justify-center">
        <Button
          onClick={() => {
            // Cookie-Einstellungen zurücksetzen, um das Banner erneut anzuzeigen
            document.cookie = "cookieConsent=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
            // Seite neu laden, um das Banner anzuzeigen
            window.location.reload()
          }}
          className="bg-primary hover:bg-primary/90"
        >
          Cookie-Einstellungen ändern
        </Button>
      </div>
    </div>
  )
}

function getCategoryTitle(category: CookieCategory): string {
  switch (category) {
    case "essential":
      return "Essentielle Cookies"
    case "functional":
      return "Funktionale Cookies"
    case "analytics":
      return "Analytische Cookies"
    case "marketing":
      return "Marketing Cookies"
  }
}

function getCategoryDescription(category: CookieCategory): string {
  switch (category) {
    case "essential":
      return "Diese Cookies sind für den Betrieb der Website unbedingt erforderlich und können nicht deaktiviert werden. Sie werden in der Regel nur als Reaktion auf von Ihnen getätigte Aktionen gesetzt, die einer Dienstanforderung entsprechen, wie etwa dem Festlegen Ihrer Datenschutzeinstellungen, dem Anmelden oder dem Ausfüllen von Formularen."
    case "functional":
      return "Diese Cookies ermöglichen es der Website, erweiterte Funktionalität und Personalisierung bereitzustellen. Sie können von uns oder von Drittanbietern gesetzt werden, deren Dienste wir auf unseren Seiten eingebunden haben. Wenn Sie diese Cookies nicht zulassen, funktionieren einige oder alle dieser Dienste möglicherweise nicht einwandfrei."
    case "analytics":
      return "Diese Cookies ermöglichen es uns, Besuche und Verkehrsquellen zu zählen, damit wir die Leistung unserer Website messen und verbessern können. Sie helfen uns zu wissen, welche Seiten am beliebtesten und am wenigsten beliebt sind, und zu sehen, wie sich Besucher auf der Website bewegen. Alle Informationen, die diese Cookies sammeln, sind aggregiert und daher anonym."
    case "marketing":
      return "Diese Cookies können von unseren Werbepartnern über unsere Website gesetzt werden. Sie können von diesen Unternehmen verwendet werden, um ein Profil Ihrer Interessen zu erstellen und Ihnen relevante Anzeigen auf anderen Websites zu zeigen. Sie speichern nicht direkt persönliche Informationen, sondern basieren auf der eindeutigen Identifizierung Ihres Browsers und Internet-Geräts."
  }
}
