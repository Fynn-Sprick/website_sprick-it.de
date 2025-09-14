"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Database, Globe, Lock, PuzzleIcon as PuzzlePiece, Server } from "lucide-react"
import { ServiceCard } from "@/components/service-card"
import { Button } from "@/components/ui/button"
import { ServiceModal } from "@/components/service-modal"

// Daten für die Service-Modals
const serviceData = {
  infrastructure: {
    title: "IT-Infrastruktur",
    description:
      "Eine solide IT-Infrastruktur ist das Rückgrat jedes erfolgreichen Unternehmens. Wir planen, implementieren und warten Ihre gesamte IT-Infrastruktur, damit Sie sich auf Ihr Kerngeschäft konzentrieren können.",
    features: [
      "Netzwerkplanung und -implementierung",
      "Server-Installation und -Konfiguration",
      "Hardware-Beschaffung und -Wartung",
      "Virtualisierungslösungen",
      "Backup- und Recovery-Systeme",
      "Skalierbare Lösungen für wachsende Unternehmen",
      "24/7 Monitoring und Support",
      "Regelmäßige Wartung und Updates",
    ],
    imageSrc: "/modern-server-room.png",
    imageAlt: "IT-Infrastruktur",
    contactLink: "/termin",
    contactText: "Beratungsgespräch vereinbaren",
  },
  security: {
    title: "Cybersicherheit",
    description:
      "In der heutigen digitalen Welt sind Cyberbedrohungen allgegenwärtig. Wir bieten umfassende Sicherheitslösungen, um Ihre Daten und Systeme vor Angriffen zu schützen.",
    features: [
      "Firewall-Implementierung und -Management",
      "Endpoint-Schutz und Antivirus-Lösungen",
      "Sicherheitsaudits und Penetrationstests",
      "Datenverschlüsselung und VPN-Lösungen",
      "Mitarbeiterschulungen zur Cybersicherheit",
      "Incident Response und Recovery",
      "Compliance-Management (DSGVO, ISO 27001)",
      "Sicherheitsberatung und Risk Assessment",
    ],
    imageSrc: "/blog-cybersecurity.png",
    imageAlt: "Cybersicherheit",
    contactLink: "/termin",
    contactText: "Sicherheitsberatung anfragen",
  },
  cloud: {
    title: "Cloud-Lösungen",
    description:
      "Die Cloud bietet Flexibilität, Skalierbarkeit und Kosteneffizienz. Wir helfen Ihnen bei der Migration in die Cloud und der Verwaltung Ihrer Cloud-Dienste.",
    features: [
      "Cloud-Strategie und -Beratung",
      "Migration zu Microsoft 365 und auf den eigenen Cloud Server",
      "Hybrid-Cloud-Lösungen",
      "Cloud-Backup und -Disaster Recovery",
      "Cloud-Sicherheit und -Compliance",
      "SaaS, IaaS und PaaS Implementierungen",
      "Cloud-Kostenoptimierung",
      "Multi-Cloud-Management",
    ],
    imageSrc: "/cloud-connected-devices.png",
    imageAlt: "Cloud-Lösungen",
    contactLink: "/termin",
    contactText: "Cloud-Beratung vereinbaren",
  },
  data: {
    title: "Datenmanagement",
    description:
      "Daten sind ein wertvolles Gut für jedes Unternehmen. Wir helfen Ihnen, Ihre Daten effizient zu verwalten, zu analysieren und zu sichern.",
    features: [
      "Datenbankverwaltung und -optimierung",
      "Datensicherung und -wiederherstellung",
      "Business Intelligence und Datenanalyse",
      "Datenmigration und -integration",
      "Datenschutz und DSGVO-Compliance",
      "Big Data Lösungen",
      "Datenqualitätsmanagement",
      "Datenvisualisierung und Reporting",
    ],
    imageSrc: "/data-analytics-dashboard.png",
    imageAlt: "Datenmanagement",
    contactLink: "/termin",
    contactText: "Datenberatung anfragen",
  },
  consulting: {
    title: "IT-Beratung",
    description:
      "Unsere erfahrenen IT-Berater unterstützen Sie bei der strategischen Ausrichtung Ihrer IT an Ihren Geschäftszielen und Zukunftsplänen.",
    features: [
      "IT-Strategie und -Roadmap",
      "Digitale Transformation",
      "IT-Budgetplanung und -Optimierung",
      "Vendor Management und Beschaffung",
      "IT-Risikomanagement und -Compliance",
      "Prozessoptimierung",
      "IT-Projektmanagement",
      "Change Management und Schulungen",
    ],
    imageSrc: "/it-beratung.png",
    imageAlt: "IT-Beratung",
    contactLink: "/termin",
    contactText: "Beratungstermin vereinbaren",
  },
  hosting: {
    title: "Website & Domain Hosting",
    description:
        "Zuverlässiges Hosting für Ihre Website und Domains mit modernster Infrastruktur. Wir sorgen für schnelle Ladezeiten, hohe Verfügbarkeit und einfache Verwaltung.",
    features: [
      "Domainregistrierung und -verwaltung",
      "SSL-Zertifikate für sichere Verbindungen",
      "Webhosting mit hoher Performance",
      "E-Mail-Hosting mit eigener Domain",
      "Automatische Backups und Updates",
      "Skalierbare Hosting-Pakete",
      "DNS-Management",
      "Support bei Migration und Einrichtung",
    ],
    imageSrc: "/website-hosting.jpg",
    imageAlt: "Website & Domain Hosting",
    contactLink: "/termin",
    contactText: "Hosting-Beratung anfragen",
  },
}

export default function DienstleistungenPage() {
  // State für die Modals
  const [activeModal, setActiveModal] = useState<keyof typeof serviceData | null>(null)

  // Modal öffnen
  const openModal = (modalKey: keyof typeof serviceData) => {
    setActiveModal(modalKey)
  }

  // Modal schließen
  const closeModal = () => {
    setActiveModal(null)
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
                Unsere Dienstleistungen
              </div>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl whitespace-normal">
                Maßgeschneiderte IT-Lösungen für Ihr Unternehmen
              </h1>
              <p className="max-w-[800px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mx-auto">
                Entdecken Sie unser umfassendes Angebot an IT-Dienstleistungen, die wie Puzzleteile perfekt zu Ihren
                individuellen Anforderungen passen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="w-full py-12 md:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              icon={<Server className="h-12 w-12 text-primary" />}
              title="IT-Infrastruktur"
              description="Planung, Aufbau und Wartung Ihrer gesamten IT-Infrastruktur für optimale Performance und Zuverlässigkeit."
              onMoreInfo={() => openModal("infrastructure")}
              id="it-infrastruktur-card"
            />
            <ServiceCard
              icon={<Lock className="h-12 w-12 text-primary" />}
              title="Cybersicherheit"
              description="Umfassende Sicherheitslösungen zum Schutz Ihrer Daten und Systeme vor externen und internen Bedrohungen."
              onMoreInfo={() => openModal("security")}
              id="cybersicherheit-card"
            />
            <ServiceCard
              icon={<Globe className="h-12 w-12 text-primary" />}
              title="Cloud-Lösungen"
              description="Migration und Verwaltung Ihrer Dienste in der Cloud für mehr Flexibilität, Skalierbarkeit und Kosteneffizienz."
              onMoreInfo={() => openModal("cloud")}
              id="cloud-loesungen-card"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 mx-auto">
            <ServiceCard
              icon={<Database className="h-12 w-12 text-primary" />}
              title="Datenmanagement"
              description="Effiziente Verwaltung, Analyse und Sicherung Ihrer Unternehmensdaten für fundierte Geschäftsentscheidungen."
              onMoreInfo={() => openModal("data")}
              id="datenmanagement-card"
            />
            <ServiceCard
              icon={<PuzzlePiece className="h-12 w-12 text-primary" />}
              title="IT-Beratung"
              description="Strategische Beratung für die optimale Ausrichtung Ihrer IT an Ihren Geschäftszielen und Zukunftsplänen."
              onMoreInfo={() => openModal("consulting")}
              id="it-beratung-card"
            />
            <ServiceCard
                icon={<Globe className="h-12 w-12 text-primary" />}
                title="Website & Domain Hosting"
                description="Schnelles, sicheres und zuverlässiges Hosting für Ihre Website und Domains – inkl. Verwaltung, E-Mail und SSL-Zertifikaten."
                onMoreInfo={() => openModal("hosting")}
                id="website-hosting-card"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Bereit für passgenaue IT-Lösungen?
              </h2>
              <p className="max-w-[600px] md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto">
                Kontaktieren Sie uns noch heute und erfahren Sie, wie wir Ihre IT-Herausforderungen lösen können.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                <Link href="/termin">
                  Kontakt aufnehmen <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 transition-colors"
                asChild
              >
                <Link href="/preise">Preise ansehen</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Modals */}
      {activeModal === "infrastructure" && (
        <ServiceModal isOpen={true} onClose={closeModal} {...serviceData.infrastructure} />
      )}
      {activeModal === "security" && <ServiceModal isOpen={true} onClose={closeModal} {...serviceData.security} />}
      {activeModal === "cloud" && <ServiceModal isOpen={true} onClose={closeModal} {...serviceData.cloud} />}
      {activeModal === "data" && <ServiceModal isOpen={true} onClose={closeModal} {...serviceData.data} />}
      {activeModal === "consulting" && <ServiceModal isOpen={true} onClose={closeModal} {...serviceData.consulting} />}
      {activeModal === "hosting" && <ServiceModal isOpen={true} onClose={closeModal} {...serviceData.hosting} />}

    </div>
  )
}
