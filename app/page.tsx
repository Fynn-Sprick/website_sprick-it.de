import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle, Database, Globe, Lock, PuzzleIcon as PuzzlePiece, Server } from "lucide-react"
import { SimpleAnimatedSection } from "@/components/simple-animated-section"
import { SimpleAnimatedButton } from "@/components/simple-animated-button"
import { SimpleAnimatedCard } from "@/components/simple-animated-card"
import { SimpleAnimatedIcon } from "@/components/simple-animated-icon"
import { SimpleAnimatedText } from "@/components/simple-animated-text"
import { HomeSocialFeed } from "@/components/home-social-feed"
import SchemaOrg from "@/components/schema-org"
import { organizationSchema, websiteSchema } from "@/lib/schema"

export const metadata = {
  title: "Sprick IT | Innovative IT-Dienstleistungen für Ihr Unternehmen",
  description:
    "Sprick IT bietet maßgeschneiderte IT-Lösungen für Unternehmen jeder Größe - von IT-Infrastruktur über Cybersicherheit bis hin zu Cloud-Lösungen. Entdecken Sie, wie wir Ihre digitale Transformation vorantreiben können.",
  keywords:
    "IT-Lösungen, IT-Dienstleistungen, IT-Infrastruktur, Cybersicherheit, Cloud-Lösungen, IT-Beratung, Datenmanagement, Sprick IT, IT-Support, IT-Service, digitale Transformation, maßgeschneiderte IT-Lösungen, IT-Sicherheit, Netzwerkmanagement, IT-Consulting",
  alternates: {
    canonical: "https://sprick-it.eu",
  },
  openGraph: {
    title: "Sprick IT | Innovative IT-Dienstleistungen für Ihr Unternehmen",
    description:
      "Maßgeschneiderte IT-Lösungen für Unternehmen jeder Größe - von IT-Infrastruktur über Cybersicherheit bis hin zu Cloud-Lösungen.",
    url: "https://sprick-it.eu",
    siteName: "Sprick IT",
    images: [
      {
        url: "https://sprick-it.eu/images/startseite.png",
        width: 1200,
        height: 630,
        alt: "Sprick IT - Ihr Partner für innovative IT-Lösungen",
      },
    ],
    locale: "de_DE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sprick IT | Innovative IT-Dienstleistungen",
    description: "Maßgeschneiderte IT-Lösungen für Unternehmen jeder Größe - entdecken Sie unsere Services!",
    images: ["https://sprick-it.de/images/startseite.png"],
  },
}

export default function Home() {
  const schemas = [organizationSchema, websiteSchema]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Strukturierte Daten für SEO */}
      <SchemaOrg schema={schemas} />

      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <SimpleAnimatedSection direction="left" delay={0.1}>
              <div className="flex flex-col justify-center space-y-4">
                <div className="inline-block text-primary mb-2">
                  <span className="text-xl font-semibold">Sprick IT</span>
                </div>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
                  <SimpleAnimatedText
                    text="IT-Lösungen, die perfekt zu Ihrem Unternehmen passen"
                    staggerChildren={0.01}
                  />
                </h1>
                <p className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                  Wir verbinden Technologie und Innovation wie Puzzleteile, um maßgeschneiderte IT-Lösungen für Ihr
                  Unternehmen zu schaffen.
                </p>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <SimpleAnimatedButton size="lg" className="bg-primary hover:bg-primary/90" asChild>
                    <Link href="/termin">
                      Kontakt aufnehmen <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </SimpleAnimatedButton>
                  <SimpleAnimatedButton size="lg" variant="outline" asChild>
                    <Link href="/dienstleistungen">Unsere Dienstleistungen</Link>
                  </SimpleAnimatedButton>
                </div>
              </div>
            </SimpleAnimatedSection>
            <SimpleAnimatedSection direction="right" delay={0.3}>
              <div className="flex items-center justify-center">
                <div className="relative w-full max-w-[500px] aspect-square">
                  <Image
                    src="/images/startseite.png"
                    alt="IT-Experte bei Sprick IT - Technologie-Beratung und maßgeschneiderte IT-Lösungen"
                    width={500}
                    height={500}
                    className="object-cover rounded-lg"
                    priority
                  />
                  <SimpleAnimatedSection
                    direction="up"
                    delay={0.6}
                    className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg"
                  >
                    <div className="flex items-center gap-2">
                      <SimpleAnimatedIcon icon={<PuzzlePiece className="h-6 w-6 text-primary" />} />
                      <span className="font-medium">Passgenaue Lösungen</span>
                    </div>
                  </SimpleAnimatedSection>
                </div>
              </div>
            </SimpleAnimatedSection>
          </div>
        </div>
      </section>

      {/* Services Section - Jetzt mit grauem Hintergrund */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900">
        <div className="container px-4 md:px-6 mx-auto">
          <SimpleAnimatedSection direction="up" className="mb-12">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-white px-3 py-1 text-sm dark:bg-gray-800">
                  Unsere Dienstleistungen
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  <SimpleAnimatedText text="IT-Lösungen für jeden Bedarf" />
                </h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  Wir bieten ein breites Spektrum an IT-Dienstleistungen, die wie Puzzleteile perfekt zu Ihrem
                  Unternehmen passen.
                </p>
              </div>
            </div>
          </SimpleAnimatedSection>

          {/* Erste Reihe mit 3 Kacheln */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <SimpleAnimatedSection direction="up" delay={0.1}>
              <SimpleAnimatedCard className="flex flex-col items-start gap-2 p-6 h-full bg-white dark:bg-gray-800">
                <SimpleAnimatedIcon icon={<Server className="h-12 w-12 text-primary" />} />
                <h3 className="text-xl font-bold">IT-Infrastruktur</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Planung, Aufbau und Wartung Ihrer gesamten IT-Infrastruktur für optimale Performance.
                </p>
              </SimpleAnimatedCard>
            </SimpleAnimatedSection>
            <SimpleAnimatedSection direction="down" delay={0.2}>
              <SimpleAnimatedCard className="flex flex-col items-start gap-2 p-6 h-full bg-white dark:bg-gray-800">
                <SimpleAnimatedIcon icon={<Lock className="h-12 w-12 text-primary" />} />
                <h3 className="text-xl font-bold">Cybersicherheit</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Umfassende Sicherheitslösungen zum Schutz Ihrer Daten und Systeme vor Bedrohungen.
                </p>
              </SimpleAnimatedCard>
            </SimpleAnimatedSection>
            <SimpleAnimatedSection direction="up" delay={0.3}>
              <SimpleAnimatedCard className="flex flex-col items-start gap-2 p-6 h-full bg-white dark:bg-gray-800">
                <SimpleAnimatedIcon icon={<Globe className="h-12 w-12 text-primary" />} />
                <h3 className="text-xl font-bold">Cloud-Lösungen</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Migration und Verwaltung Ihrer Dienste in der Cloud für mehr Flexibilität und Skalierbarkeit.
                </p>
              </SimpleAnimatedCard>
            </SimpleAnimatedSection>
          </div>

          {/* Zweite Reihe mit 2 Kacheln, mittig ausgerichtet */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8  mx-auto">
            <SimpleAnimatedSection direction="down" delay={0.4}>
              <SimpleAnimatedCard className="flex flex-col items-start gap-2 p-6 h-full bg-white dark:bg-gray-800">
                <SimpleAnimatedIcon icon={<Database className="h-12 w-12 text-primary" />} />
                <h3 className="text-xl font-bold">Datenmanagement</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Effiziente Verwaltung, Analyse und Sicherung Ihrer Unternehmensdaten.
                </p>
              </SimpleAnimatedCard>
            </SimpleAnimatedSection>
            <SimpleAnimatedSection direction="up" delay={0.5}>
              <SimpleAnimatedCard className="flex flex-col items-start gap-2 p-6 h-full bg-white dark:bg-gray-800">
                <SimpleAnimatedIcon icon={<PuzzlePiece className="h-12 w-12 text-primary" />} />
                <h3 className="text-xl font-bold">IT-Beratung</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Strategische Beratung für die optimale Ausrichtung Ihrer IT an Ihren Geschäftszielen.
                </p>
              </SimpleAnimatedCard>
            </SimpleAnimatedSection>
            <SimpleAnimatedSection direction="down" delay={0.6}>
              <SimpleAnimatedCard className="flex flex-col items-start gap-2 p-6 h-full bg-white dark:bg-gray-800">
                <SimpleAnimatedIcon icon={<Globe className="h-12 w-12 text-primary" />} />
                <h3 className="text-xl font-bold">Website & Domain Hosting</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Schnelles und sicheres Hosting inkl. Domainverwaltung, SSL-Zertifikaten und E-Mail-Funktion.
                </p>
              </SimpleAnimatedCard>
            </SimpleAnimatedSection>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Jetzt mit weißem Hintergrund */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-gray-800">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <SimpleAnimatedSection direction="left">
              <div className="flex flex-col justify-center space-y-4">
                <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-700">
                  Warum Sprick IT?
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  <SimpleAnimatedText text="Wir verbinden, was zusammengehört" />
                </h2>
                <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  Bei Sprick IT verstehen wir, dass jedes Unternehmen einzigartig ist. Deshalb bieten wir
                  keine Standardlösungen, sondern maßgeschneiderte IT-Konzepte.
                </p>
                <ul className="grid gap-3">
                  <SimpleAnimatedSection direction="left" delay={0.1}>
                    <li className="flex items-center gap-2">
                      <SimpleAnimatedIcon icon={<CheckCircle className="h-5 w-5 text-primary" />} />
                      <span>Maßgeschneiderte Lösungen für Ihre individuellen Anforderungen</span>
                    </li>
                  </SimpleAnimatedSection>
                  <SimpleAnimatedSection direction="left" delay={0.2}>
                    <li className="flex items-center gap-2">
                      <SimpleAnimatedIcon icon={<CheckCircle className="h-5 w-5 text-primary" />} />
                      <span>Erfahrenes Team mit umfassendem technischen Know-how</span>
                    </li>
                  </SimpleAnimatedSection>
                  <SimpleAnimatedSection direction="left" delay={0.3}>
                    <li className="flex items-center gap-2">
                      <SimpleAnimatedIcon icon={<CheckCircle className="h-5 w-5 text-primary" />} />
                      <span>Zuverlässiger Support und kontinuierliche Betreuung</span>
                    </li>
                  </SimpleAnimatedSection>
                  <SimpleAnimatedSection direction="left" delay={0.4}>
                    <li className="flex items-center gap-2">
                      <SimpleAnimatedIcon icon={<CheckCircle className="h-5 w-5 text-primary" />} />
                      <span>Innovative Ansätze für zukunftssichere IT-Infrastrukturen</span>
                    </li>
                  </SimpleAnimatedSection>
                  <SimpleAnimatedSection direction="left" delay={0.5}>
                    <li className="flex items-center gap-2">
                      <SimpleAnimatedIcon icon={<CheckCircle className="h-5 w-5 text-primary" />} />
                      <span>Transparente Kommunikation und faire Preisgestaltung</span>
                    </li>
                  </SimpleAnimatedSection>
                </ul>
              </div>
            </SimpleAnimatedSection>
            <SimpleAnimatedSection direction="right" delay={0.3}>
              <div className="flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4">
                  <SimpleAnimatedSection direction="up" delay={0.1}>
                    <div className="aspect-square bg-primary/10 rounded-lg flex items-center justify-center">
                      <SimpleAnimatedIcon icon={<PuzzlePiece className="h-16 w-16 text-primary" />} pulseEffect />
                    </div>
                  </SimpleAnimatedSection>
                  <SimpleAnimatedSection direction="up" delay={0.2}>
                    <div className="aspect-square bg-primary/20 rounded-lg flex items-center justify-center">
                      <SimpleAnimatedIcon icon={<Server className="h-16 w-16 text-primary" />} pulseEffect />
                    </div>
                  </SimpleAnimatedSection>
                  <SimpleAnimatedSection direction="up" delay={0.3}>
                    <div className="aspect-square bg-primary/30 rounded-lg flex items-center justify-center">
                      <SimpleAnimatedIcon icon={<Lock className="h-16 w-16 text-primary" />} pulseEffect />
                    </div>
                  </SimpleAnimatedSection>
                  <SimpleAnimatedSection direction="up" delay={0.4}>
                    <div className="aspect-square bg-primary/40 rounded-lg flex items-center justify-center">
                      <SimpleAnimatedIcon icon={<Globe className="h-16 w-16 text-primary" />} pulseEffect />
                    </div>
                  </SimpleAnimatedSection>
                </div>
              </div>
            </SimpleAnimatedSection>
          </div>
        </div>
      </section>

      {/* Social Media Feed Section - Jetzt mit grauem Hintergrund */}
      <section className="bg-gray-50 dark:bg-gray-900">
        <HomeSocialFeed />
      </section>

      {/* CTA Section - Behält die Primary-Farbe */}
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
                  <Link href="/termin">
                    Kontakt aufnehmen <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </SimpleAnimatedButton>
                <SimpleAnimatedButton
                  size="lg"
                  className="bg-transparent border-2 border-white text-white hover:bg-white/10 transition-colors"
                  asChild
                >
                  <Link href="/dienstleistungen">Mehr erfahren</Link>
                </SimpleAnimatedButton>
              </div>
            </div>
          </SimpleAnimatedSection>
        </div>
      </section>
    </div>
  )
}
