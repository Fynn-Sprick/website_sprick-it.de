"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, ArrowRight, Info, Shield } from "lucide-react"
import { SimpleAnimatedSection } from "@/components/simple-animated-section"
import { SimpleAnimatedText } from "@/components/simple-animated-text"
import { SimpleAnimatedButton } from "@/components/simple-animated-button"
import { PriceCalculator, formatPrice, packages } from "@/components/price-calculator"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Switch } from "@/components/ui/switch"

// Preise für individuelle Dienstleistungen (ohne MwSt.)
const individualServices = [
  {
    title: "Special IT-Beratung",
    description: "Professionelle Beratung zu IT-Strategie, Infrastruktur und Sicherheit.",
    price: 80, // Preis ohne MwSt.
    unit: "pro Stunde",
  },
  {
    title: "IT-Support",
    description: "Technischer Support und Wartung für Ihre IT-Systeme.",
    price: 80, // Preis ohne MwSt.
    unit: "pro Stunde",
  },
  {
    title: "Netzwerkverwaltung",
    description: "Verwaltung und Überwachung Ihres Netzwerks.",
    basePrice: 250, // Preis ohne MwSt.
    hourlyPrice: 85, // Preis ohne MwSt.
    hasMultiplePrices: true,
  },
  {
    title: "Antivirus-Schutz",
    description: "Umfassender Schutz vor Malware, Viren und anderen Bedrohungen.",
    price: 8, // Preis ohne MwSt.
    unit: "pro Gerät/Monat",
    note: "Geräte umfassen: PC, Laptop, Server und Mobilgeräte",
  },
  {
    title: "Software Monitoring/Verwaltung",
    description: "Installation per Remote, automatische Updates und Deinstallation von Programmen.",
    price: 4, // Preis ohne MwSt.
    unit: "pro PC/Monat",
    note: "Beinhaltet zentrale Verwaltung, Ferninstallation und automatische Updates",
  },
  {
    id: "hosting",
    title: "Website & Domain Hosting",
    description: "Schnelles und sicheres Hosting inkl. Domainverwaltung, SSL-Zertifikaten und E-Mail-Funktion.",
    basePrice: 80,
    domainPrice: 10, // Preis ohne MwSt.
    unit: "pro Domain/Jahr",
    note: "Beinhaltet Domainregistrierung, SSL-Zertifikate, E-Mail-Hosting und regelmäßige Backups",
    hasMultiplePrices: true,
  },
]

export function PricesClient() {
  // Ändere die Standardeinstellung für showVAT von true auf false
  // State für MwSt.-Anzeige (true = mit MwSt., false = ohne MwSt.)
  const [showVAT, setShowVAT] = useState<boolean>(false)

  // Hilfsfunktion zum Erstellen der Kontaktformular-URLs
  const createContactUrl = (subject: string, packageName: string, price: number) => {
    const params = new URLSearchParams()
    params.append("subject", subject)
    params.append("package", packageName)

    const formattedPrice = formatPrice(price, showVAT)
    params.append("price", `${formattedPrice}€ monatlich ${showVAT ? "inkl. MwSt." : "zzgl. MwSt."}`)

    return `/termin?${params.toString()}`
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container px-4 md:px-6 mx-auto">
          <SimpleAnimatedSection direction="up">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
                  Unsere Preise
                </div>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl whitespace-normal">
                  <SimpleAnimatedText text="Transparente Preise für Ihre IT-Lösungen" />
                </h1>
                <p className="max-w-[800px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mx-auto">
                  Wir bieten maßgeschneiderte IT-Lösungen zu fairen und transparenten Preisen, die auf Ihre
                  individuellen Anforderungen zugeschnitten sind.
                </p>
              </div>
            </div>
          </SimpleAnimatedSection>
        </div>
      </section>

      {/* Price Calculator Section - Jetzt grau statt weiß */}
      <section className="w-full py-12 md:py-24 bg-gray-50 dark:bg-gray-900" id="calculator">
        <div className="container px-4 md:px-6 mx-auto">
          <SimpleAnimatedSection direction="up">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  <SimpleAnimatedText text="Berechnen Sie Ihr individuelles Angebot" />
                </h2>
                <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mx-auto">
                  Wählen Sie die Dienste und Optionen, die Ihren Anforderungen entsprechen, und erhalten Sie eine
                  Preisschätzung.
                </p>
              </div>
            </div>
          </SimpleAnimatedSection>

          <PriceCalculator />
        </div>
      </section>

      {/* Pricing Section - Jetzt weiß statt grau */}
      <section className="w-full py-12 md:py-24 bg-white dark:bg-gray-800" id="pricing">
        <div className="container px-4 md:px-6 mx-auto">
          <SimpleAnimatedSection direction="up">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  <SimpleAnimatedText text="Wählen Sie das passende Paket" />
                </h2>
                <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mx-auto">
                  Unsere Preismodelle sind flexibel und können an Ihre spezifischen Bedürfnisse angepasst werden.
                </p>
              </div>
            </div>
          </SimpleAnimatedSection>

          {/* MwSt. Toggle */}
          <div className="flex justify-center items-center mb-8">
            <div className="flex items-center space-x-2 bg-gray-50 dark:bg-gray-900 px-4 py-2 rounded-full shadow-sm">
              <span className="text-sm text-gray-500">ohne MwSt.</span>
              <Switch checked={showVAT} onCheckedChange={setShowVAT} />
              <span className="text-sm text-gray-500">inkl. MwSt.</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Basic Package */}
            <SimpleAnimatedSection direction="up" delay={0.1}>
              <div
                id="basic"
                className="flex flex-col p-6 bg-gray-50 shadow-lg rounded-lg dark:bg-gray-900 justify-between h-full"
              >
                <div>
                  <h3 className="text-2xl font-bold text-center">Basis</h3>
                  <div className="mt-4 text-center text-gray-500 dark:text-gray-400">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      €{formatPrice(packages.basic.price, showVAT)}
                    </span>
                    <span className="text-sm">/monatlich {showVAT ? "inkl. MwSt." : "zzgl. MwSt."}</span>
                  </div>
                  <ul className="mt-6 space-y-4">
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>2,5 Stunden IT-Support pro Monat</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Grundlegende Netzwerkverwaltung</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>E-Mail-Hosting und Konfiguration</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Tägliche Datensicherung (12 Tage Aufbewahrung)</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Basis-Monitoring der IT-Infrastruktur</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Antivirus-Schutz für bis zu 3 Geräte</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <div className="flex items-center">
                        <span>Reaktionszeit: 8 Stunden</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="h-4 w-4 ml-2 text-gray-400" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Nur innerhalb der Arbeitszeiten (Mo-Fr, 9-17 Uhr)</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="mt-6">
                  <SimpleAnimatedButton className="w-full" asChild>
                    <Link href={createContactUrl("Anfrage Basis-Paket", "Basis", packages.basic.price)}>
                      Anfrage stellen
                    </Link>
                  </SimpleAnimatedButton>
                </div>
              </div>
            </SimpleAnimatedSection>

            {/* Professional Package */}
            <SimpleAnimatedSection direction="up" delay={0.2}>
              <div
                id="professional"
                className="flex flex-col p-6 bg-primary text-white shadow-lg rounded-lg justify-between h-full relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4">
                  <div className="bg-white text-primary font-bold py-1 px-4 rounded-full transform rotate-45 shadow-md">
                    Beliebt
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-center">Professional</h3>
                  <div className="mt-4 text-center">
                    <span className="text-4xl font-bold">€{formatPrice(packages.professional.price, showVAT)}</span>
                    <span className="text-sm">/monatlich {showVAT ? "inkl. MwSt." : "zzgl. MwSt."}</span>
                  </div>
                  <ul className="mt-6 space-y-4">
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-white mr-2" />
                      <span>7,5 Stunden IT-Support pro Monat</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-white mr-2" />
                      <span>Erweiterte Netzwerkverwaltung</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-white mr-2" />
                      <span>Cloud-Lösungen und -Migration</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-white mr-2" />
                      <span>Tägliche Datensicherung (30 Tage lokal, 14 Tage Cloud)</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-white mr-2" />
                      <span>Erweitertes Monitoring mit Benachrichtigungen</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-white mr-2" />
                      <span>Antivirus-Schutz für bis zu 5 Geräte</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-white mr-2" />
                      <div className="flex items-center">
                        <span>Reaktionszeit: 4 Stunden</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="h-4 w-4 ml-2 text-white/70" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Nur innerhalb der Arbeitszeiten (Mo-Fr, 9-17 Uhr)</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-white mr-2" />
                      <span>Monatliche IT-Sicherheitsüberprüfung</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6">
                  <SimpleAnimatedButton className="w-full bg-white text-primary hover:bg-white/90" asChild>
                    <Link
                      href={createContactUrl("Anfrage Professional-Paket", "Professional", packages.professional.price)}
                    >
                      Anfrage stellen
                    </Link>
                  </SimpleAnimatedButton>
                </div>
              </div>
            </SimpleAnimatedSection>

            {/* Enterprise Package */}
            <SimpleAnimatedSection direction="up" delay={0.3}>
              <div
                id="enterprise"
                className="flex flex-col p-6 bg-gray-50 shadow-lg rounded-lg dark:bg-gray-900 justify-between h-full"
              >
                <div>
                  <h3 className="text-2xl font-bold text-center">Enterprise</h3>
                  <div className="mt-4 text-center text-gray-500 dark:text-gray-400">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      €{formatPrice(packages.enterprise.price, showVAT)}
                    </span>
                    <span className="text-sm">/monatlich {showVAT ? "inkl. MwSt." : "zzgl. MwSt."}</span>
                  </div>
                  <ul className="mt-6 space-y-4">
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>15 Stunden IT-Support pro Monat</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Komplette Netzwerkverwaltung</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Lokale Sicherung (30 Tage) & Cloud-Speicher nach Bedarf</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Premium-Monitoring mit 24/7 Überwachung</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Antivirus-Schutz für bis zu 10 Geräte</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <div className="flex items-center">
                        <span>Reaktionszeit: 1 Stunde</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="h-4 w-4 ml-2 text-gray-400" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Nur innerhalb der Arbeitszeiten (Mo-Fr, 9-17 Uhr)</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Wöchentliche IT-Sicherheitsüberprüfung</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Disaster Recovery Plan</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6">
                  <SimpleAnimatedButton className="w-full" asChild>
                    <Link href={createContactUrl("Anfrage Enterprise-Paket", "Enterprise", packages.enterprise.price)}>
                      Anfrage stellen
                    </Link>
                  </SimpleAnimatedButton>
                </div>
              </div>
            </SimpleAnimatedSection>
          </div>

          <div className="mt-8 text-center">
            <div className="inline-block bg-gray-50 dark:bg-gray-900 p-4 rounded-lg max-w-xl mx-auto">
              <p className="text-gray-700 dark:text-gray-300">
                <Info className="h-4 w-4 inline mr-2 text-primary" />
                Jede weitere Arbeitsstunde über das enthaltene Kontingent hinaus wird mit{" "}
                <strong>{formatPrice(80, showVAT)}€ pro Stunde</strong> berechnet.{" "}
                {showVAT ? "inkl. MwSt." : "zzgl. MwSt."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Preisgarantie Section - Jetzt grau statt weiß */}
      <section className="w-full py-8 md:py-12 bg-gray-50 dark:bg-gray-900">
        <div className="container px-4 md:px-6 mx-auto">
          <SimpleAnimatedSection direction="up">
            <div className="max-w-3xl mx-auto bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-100 dark:border-blue-800">
              <div className="flex items-start">
                <Shield className="h-6 w-6 text-blue-500 mr-3 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-blue-700 dark:text-blue-300 mb-2">Unsere Preisgarantie</h3>
                  <p className="text-blue-600 dark:text-blue-400">
                    Wir garantieren Ihnen stabile Preise für die gesamte Laufzeit Ihres Vertrages. Bei einer
                    Vertragsverlängerung werden eventuelle Preisanpassungen mindestens 3 Monate im Voraus angekündigt,
                    damit Sie ausreichend Zeit haben, Ihre Entscheidung zu treffen.
                  </p>
                </div>
              </div>
            </div>
          </SimpleAnimatedSection>
        </div>
      </section>

      {/* Individual Pricing Section - Jetzt weiß statt grau */}
      <section className="w-full py-12 md:py-24 bg-white dark:bg-gray-800">
        <div className="container px-4 md:px-6 mx-auto">
          <SimpleAnimatedSection direction="up">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  <SimpleAnimatedText text="Individuelle Dienstleistungen" />
                </h2>
                <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mx-auto">
                  Neben unseren Paketen bieten wir auch einzelne Dienstleistungen an, die nach Aufwand abgerechnet
                  werden.
                </p>
              </div>
            </div>
          </SimpleAnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {individualServices.map((service, index) => (
              <SimpleAnimatedSection key={service.title} direction="up" delay={0.1 * (index + 1)}>
                <div className="bg-gray-50 p-6 rounded-lg dark:bg-gray-900">
                  <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">{service.description}</p>
                  {service.id === "hosting" ? (
                      <div className="flex flex-col space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xl font-bold">{formatPrice(service.basePrice || 0, showVAT)}€</span>
                          <span className="text-gray-500 dark:text-gray-400">
                          Einrichtungsgebühr {showVAT ? "inkl. MwSt." : "zzgl. MwSt."}
                        </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xl font-bold">{formatPrice(service.domainPrice || 0, showVAT)}€</span>
                          <span className="text-gray-500 dark:text-gray-400">
                          pro Domain {showVAT ? "inkl. MwSt." : "zzgl. MwSt."}
                        </span>
                        </div>
                      </div>
                      ) : service.hasMultiplePrices ? (
                    <div className="flex flex-col space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold">{formatPrice(service.basePrice || 0, showVAT)}€</span>
                        <span className="text-gray-500 dark:text-gray-400">
                          Grundgebühr pro Monat {showVAT ? "inkl. MwSt." : "zzgl. MwSt."}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold">{formatPrice(service.hourlyPrice || 0, showVAT)}€</span>
                        <span className="text-gray-500 dark:text-gray-400">
                          pro Stunde {showVAT ? "inkl. MwSt." : "zzgl. MwSt."}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold">{formatPrice(service.price, showVAT)}€</span>
                      <span className="text-gray-500 dark:text-gray-400">
                        {service.unit} {showVAT ? "inkl. MwSt." : "zzgl. MwSt."}
                      </span>
                    </div>
                  )}
                  {service.note && (
                    <p className="text-sm text-gray-500 mt-2">
                      <Info className="h-3 w-3 inline mr-1" />
                      {service.note}
                    </p>
                  )}
                </div>
              </SimpleAnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section - Jetzt grau statt weiß */}
      <section className="w-full py-12 md:py-24 bg-gray-50 dark:bg-gray-900" id="faq">
        <div className="container px-4 md:px-6 mx-auto">
          <SimpleAnimatedSection direction="up">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  <SimpleAnimatedText text="Häufig gestellte Fragen" />
                </h2>
                <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mx-auto">
                  Antworten auf die häufigsten Fragen zu unseren Preisen und Dienstleistungen.
                </p>
              </div>
            </div>
          </SimpleAnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <SimpleAnimatedSection direction="up" delay={0.1}>
              <div className="space-y-2 bg-white dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold">Gibt es versteckte Kosten?</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Nein, wir legen großen Wert auf Transparenz. Alle Kosten werden im Vorfeld klar kommuniziert und in
                  Ihrem individuellen Angebot detailliert aufgeführt.
                </p>
              </div>
            </SimpleAnimatedSection>

            <SimpleAnimatedSection direction="up" delay={0.2}>
              <div className="space-y-2 bg-white dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold">Kann ich zwischen den Paketen wechseln?</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Ja, Sie können jederzeit zwischen den Paketen wechseln. Die Mindestvertragslaufzeit beträgt in der
                  Regel 12 Monate, danach können Sie monatlich kündigen oder das Paket ändern.
                </p>
              </div>
            </SimpleAnimatedSection>

            <SimpleAnimatedSection direction="up" delay={0.3}>
              <div className="space-y-2 bg-white dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold">Was passiert, wenn ich mehr Support-Stunden benötige?</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Zusätzliche Support-Stunden werden mit {formatPrice(80, showVAT)}€ pro Stunde{" "}
                  {showVAT ? "inkl. MwSt." : "zzgl. MwSt."} abgerechnet, unabhängig vom gewählten Paket. Sie können auch
                  jederzeit auf ein höheres Paket mit mehr inkludierten Stunden upgraden.
                </p>
              </div>
            </SimpleAnimatedSection>

            <SimpleAnimatedSection direction="up" delay={0.4}>
              <div className="space-y-2 bg-white dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold">Was zählt als Gerät beim Antivirus-Schutz?</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Als Geräte zählen PCs, Laptops, Server und Mobilgeräte (Smartphones, Tablets). Jedes Gerät, das mit
                  unserer Antivirus-Lösung geschützt wird, wird einzeln gezählt.
                </p>
              </div>
            </SimpleAnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-white">
        <div className="container px-4 md:px-6 mx-auto">
          <SimpleAnimatedSection direction="up">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  <SimpleAnimatedText text="Bereit für passgenaue IT-Lösungen?" />
                </h2>
                <p className="max-w-[600px] md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto">
                  Kontaktieren Sie uns noch heute und erfahren Sie, wie wir Ihre IT-Herausforderungen lösen können.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <SimpleAnimatedButton size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                  <Link href="/termin?subject=Anfrage IT-Lösungen">
                    Kontakt aufnehmen <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </SimpleAnimatedButton>
              </div>
            </div>
          </SimpleAnimatedSection>
        </div>
      </section>
    </div>
  )
}
