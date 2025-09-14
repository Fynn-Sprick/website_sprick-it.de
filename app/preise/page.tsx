export const metadata = {
  title: "Preise & Pakete | Sprick IT",
  description:
    "Transparente Preise für IT-Dienstleistungen: Wählen Sie aus unseren maßgeschneiderten Paketen Basic, Professional und Enterprise oder berechnen Sie Ihr individuelles Angebot mit unserem Preisrechner.",
  keywords:
    "IT-Preise, IT-Pakete, IT-Dienstleistungen Kosten, Preisrechner, IT-Support Preise, IT-Infrastruktur Kosten, Sprick IT",
  alternates: {
    canonical: "https://sprick-it.de/preise",
  },
  openGraph: {
    title: "Preise & Pakete | Sprick IT",
    description:
      "Transparente Preise für IT-Dienstleistungen: Entdecken Sie unsere flexiblen Pakete und berechnen Sie Ihr individuelles Angebot.",
    url: "https://sprick-it.de/preise",
    siteName: "Sprick IT",
    images: [
      {
        url: "https://sprick-it.de/images/preise-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Sprick IT - Transparente Preise für IT-Dienstleistungen",
      },
    ],
    locale: "de_DE",
    type: "website",
  },
}

import { PricesClient } from "./prices-client"

export default function PreisePage() {
  return <PricesClient />
}
