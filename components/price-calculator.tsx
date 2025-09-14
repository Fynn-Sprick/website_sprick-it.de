"use client"

import { useState, useEffect } from "react"
import { Check, Info, Send, Shield } from "lucide-react"
import { SimpleAnimatedButton } from "./simple-animated-button"
import { Slider } from "@/components/ui/slider"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

// MwSt.-Satz in Deutschland (19%)
const VAT_RATE = 0.19

// Preisdaten für die verschiedenen Dienstleistungen (Preise ohne MwSt.)
const services = [
  {
    id: "it-support",
    name: "IT-Support",
    description: "Technischer Support und Wartung",
    basePrice: 0,
    pricePerHour: 70, // Preis ohne MwSt.
    hourly: true,
    tooltip: "Beinhaltet Fernwartung, Telefonsupport und E-Mail-Support",
  },
  {
    id: "network",
    name: "Netzwerkverwaltung",
    description: "Verwaltung und Überwachung Ihres Netzwerks",
    basePrice: 250, // Preis ohne MwSt.
    pricePerHour: 85, // Preis ohne MwSt.
    hourly: true,
    tooltip: "Beinhaltet Netzwerküberwachung, Firewall-Management und VPN-Zugang",
  },
  {
    id: "monitoring",
    name: "Monitoring",
    description: "Überwachung Ihrer IT-Infrastruktur",
    basePrice: 150, // Preis ohne MwSt.
    pricePerHour: 0,
    hourly: false,
    tooltip: "24/7 Überwachung Ihrer Server, Netzwerke und kritischen Dienste",
  },
  {
    id: "antivirus",
    name: "Antivirus-Schutz",
    description: "Schutz vor Malware und Viren",
    basePrice: 0,
    pricePerDevice: 8, // Preis ohne MwSt.
    hourly: false,
    tooltip: "Umfassender Schutz für PCs, Laptops, Server und Mobilgeräte",
  },
  {
    id: "software-management",
    name: "Software Monitoring/Verwaltung",
    description: "Installation per Remote & Automatische Updates",
    basePrice: 0,
    pricePerDevice: 4, // Preis ohne MwSt.
    hourly: false,
    tooltip: "Ferninstallation, automatische Updates und Deinstallation von Programmen",
  },
  {
    id: "website-hosting",
    name: "Website & Domain Hosting",
    description: "Schnelles Hosting inkl. Domain & SSL",
    basePrice: 80,
    pricePerDomain: 10, // Preis ohne MwSt.
    hourly: false,
    tooltip: "Beinhaltet Domainverwaltung, SSL-Zertifikate, E-Mail-Hosting und regelmäßige Backups",
  },
]

// Zusatzoptionen (Preise ohne MwSt.)
const addons = [
  {
    id: "backup",
    name: "Erweiterte Datensicherung",
    description: "Tägliche Backups mit längerer Aufbewahrung",
    price: 200, // Preis ohne MwSt.
    tooltip: "Tägliche Backups mit 30-tägiger Aufbewahrung und Disaster Recovery",
  },
  {
    id: "special-consulting",
    name: "Special IT-Beratung",
    description: "Professionelle Beratung zu IT-Strategie",
    price: 300, // Preis ohne MwSt.
    tooltip: "Monatliche Beratungssitzungen zu IT-Strategie, Infrastruktur und Sicherheit",
  },
]

// Paketpreise (ohne MwSt.)
export const packages = {
  basic: {
    price: 499, // Preis ohne MwSt.
    name: "Basis",
  },
  professional: {
    price: 999, // Preis ohne MwSt.
    name: "Professional",
  },
  enterprise: {
    price: 1999, // Preis ohne MwSt.
    name: "Enterprise",
  },
}

// Funktion zum Berechnen des Preises mit MwSt.
export const addVAT = (price: number): number => {
  return price * (1 + VAT_RATE)
}

// Funktion zum Formatieren des Preises
export const formatPrice = (price: number, showVAT = true): string => {
  return showVAT
    ? addVAT(price).toLocaleString("de-DE", { maximumFractionDigits: 2 })
    : price.toLocaleString("de-DE", { maximumFractionDigits: 2 })
}

export function PriceCalculator() {
  // State für ausgewählte Dienste
  const [selectedServices, setSelectedServices] = useState<string[]>(["it-support", "monitoring"])
  // State für Anzahl der Support-Stunden
  const [itSupportHours, setItSupportHours] = useState<number>(2.5)
  // State für Anzahl der Netzwerkverwaltungs-Stunden
  const [networkHours, setNetworkHours] = useState<number>(2)
  // State für Anzahl der Geräte
  const [deviceCount, setDeviceCount] = useState<number>(3)
  // State für Anzahl der PCs für Software-Verwaltung
  const [softwareManagementDeviceCount, setSoftwareManagementDeviceCount] = useState<number>(3)
  // State für ausgewählte Zusatzoptionen
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])
  // State für den Gesamtpreis
  const [totalPrice, setTotalPrice] = useState<number>(0)
  // State für monatlichen vs. jährlichen Preis
  const [isAnnual, setIsAnnual] = useState<boolean>(false)
  // Ändere die Standardeinstellung für showVAT von true auf false
  // State für MwSt.-Anzeige (true = mit MwSt., false = ohne MwSt.)
  const [showVAT, setShowVAT] = useState<boolean>(false)

  // Berechne den Gesamtpreis basierend auf den Auswahlmöglichkeiten
  useEffect(() => {
    let price = 0

    // Berechne Preis für ausgewählte Dienste
    selectedServices.forEach((serviceId) => {
      const service = services.find((s) => s.id === serviceId)
      if (service) {
        if (serviceId === "it-support") {
          price += service.pricePerHour * itSupportHours
        } else if (serviceId === "network") {
          price += service.basePrice + service.pricePerHour * networkHours
        } else if (serviceId === "antivirus") {
          price += service.pricePerDevice * deviceCount
        } else if (serviceId === "software-management") {
          price += service.pricePerDevice * softwareManagementDeviceCount
        } else {
          price += service.basePrice
        }
      }
    })

    // Füge Preise für Zusatzoptionen hinzu
    selectedAddons.forEach((addonId) => {
      const addon = addons.find((a) => a.id === addonId)
      if (addon) {
        price += addon.price
      }
    })

    // Rabatt für jährliche Zahlung (10%)
    if (isAnnual) {
      price = price * 12 * 0.9
    }

    setTotalPrice(price)
  }, [
    selectedServices,
    itSupportHours,
    networkHours,
    deviceCount,
    softwareManagementDeviceCount,
    selectedAddons,
    isAnnual,
  ])

  // Toggle-Funktion für Dienste
  const toggleService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId],
    )
  }

  // Toggle-Funktion für Zusatzoptionen
  const toggleAddon = (addonId: string) => {
    setSelectedAddons((prev) => (prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]))
  }

  // Erstelle URL-Parameter für das Kontaktformular
  const createContactParams = () => {
    const params = new URLSearchParams()

    // Füge Betreff hinzu
    params.append("subject", "Individuelles Angebot")

    // Füge ausgewählte Dienste hinzu
    if (selectedServices.length > 0) {
      const serviceNames = selectedServices
        .map((id) => {
          const service = services.find((s) => s.id === id)
          if (service) {
            if (id === "it-support") {
              return `${service.name} (${itSupportHours} Stunden)`
            } else if (id === "network") {
              return `${service.name} (${networkHours} Stunden)`
            } else if (id === "antivirus") {
              return `${service.name} (${deviceCount} Geräte)`
            } else if (id === "software-management") {
              return `${service.name} (${softwareManagementDeviceCount} PCs)`
            } else {
              return service.name
            }
          }
          return ""
        })
        .filter(Boolean)

      params.append("services", serviceNames.join(", "))
    }

    // Füge ausgewählte Zusatzoptionen hinzu
    if (selectedAddons.length > 0) {
      const addonNames = selectedAddons
        .map((id) => {
          const addon = addons.find((a) => a.id === id)
          return addon ? addon.name : ""
        })
        .filter(Boolean)

      params.append("addons", addonNames.join(", "))
    }

    // Füge Zahlungsintervall hinzu
    params.append("payment", isAnnual ? "jährlich" : "monatlich")

    // Füge geschätzten Preis hinzu
    const displayPrice = showVAT ? addVAT(totalPrice) : totalPrice
    const formattedPrice = displayPrice.toLocaleString("de-DE", { maximumFractionDigits: 2 })
    params.append(
      "price",
      `${formattedPrice}€ ${isAnnual ? "pro Jahr" : "pro Monat"} ${showVAT ? "inkl. MwSt." : "zzgl. MwSt."}`,
    )

    return params.toString()
  }

  return (
    <div className="w-full max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      <div className="p-6 md:p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold">Individuelles Angebot berechnen</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">ohne MwSt.</span>
            <Switch checked={showVAT} onCheckedChange={setShowVAT} />
            <span className="text-sm text-gray-500">inkl. MwSt.</span>
          </div>
        </div>

        {/* Dienste auswählen */}
        <div className="mb-8">
          <h4 className="text-lg font-medium mb-4">Wählen Sie Ihre Dienste</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((service) => (
              <div
                key={service.id}
                onClick={() => toggleService(service.id)}
                className={cn(
                  "p-4 border rounded-lg cursor-pointer transition-all",
                  selectedServices.includes(service.id)
                    ? "border-primary bg-primary/5"
                    : "border-gray-200 hover:border-primary/50",
                )}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center">
                      <h5 className="font-medium">{service.name}</h5>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="h-4 w-4 ml-2 text-gray-400" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{service.tooltip}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <p className="text-sm text-gray-500">{service.description}</p>
                  </div>
                  <div
                    className={cn(
                      "w-5 h-5 rounded-full flex items-center justify-center",
                      selectedServices.includes(service.id) ? "bg-primary text-white" : "border border-gray-300",
                    )}
                  >
                    {selectedServices.includes(service.id) && <Check className="h-3 w-3" />}
                  </div>
                </div>
                <div className="mt-2 text-sm">
                  {service.id === "antivirus" || service.id === "software-management" ? (
                    <span>
                      <span className="font-medium">{formatPrice(service.pricePerDevice, showVAT)}€</span> pro{" "}
                      {service.id === "software-management" ? "PC" : "Gerät"}/Monat
                    </span>
                  ) : service.id === "website-hosting" ? (
                      <span>
                        <span className="font-medium">{formatPrice(service.basePrice, showVAT)}€</span> Einrichtungsgebühr +{" "}
                        <span className="font-medium">{formatPrice(service.pricePerDomain, showVAT)}€</span> pro{" "}
                        {service.id === "website-hosting"}Domain/Monat
                    </span>
                  ) : service.basePrice > 0 && service.pricePerHour > 0 ? (
                    <span>
                      <span className="font-medium">{formatPrice(service.basePrice, showVAT)}€</span> Grundgebühr +{" "}
                      <span className="font-medium">{formatPrice(service.pricePerHour, showVAT)}€</span> pro Stunde
                    </span>
                  ) : service.basePrice > 0 ? (
                    <span>
                      <span className="font-medium">{formatPrice(service.basePrice, showVAT)}€</span> monatlich
                    </span>
                  ) : (
                    <span>
                      <span className="font-medium">{formatPrice(service.pricePerHour, showVAT)}€</span> pro Stunde
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Konfigurationsoptionen basierend auf ausgewählten Diensten */}
        {selectedServices.includes("it-support") && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-lg font-medium">IT-Support Stunden pro Monat</h4>
              <span className="font-bold text-xl">{itSupportHours}</span>
            </div>
            <Slider
              value={[itSupportHours]}
              min={1}
              max={20}
              step={0.5}
              onValueChange={(value) => setItSupportHours(value[0])}
              className="my-4"
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>1</span>
              <span>10</span>
              <span>20</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              <Info className="h-3 w-3 inline mr-1" />
              Support nur innerhalb der Arbeitszeiten (Mo-Fr, 9-17 Uhr)
            </p>
            <p className="text-xs text-gray-500 mt-1">
              <Info className="h-3 w-3 inline mr-1" />
              Jede weitere Stunde über das gebuchte Kontingent hinaus wird mit {formatPrice(80, showVAT)}€/Stunde
              berechnet.
            </p>
          </div>
        )}

        {selectedServices.includes("network") && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-lg font-medium">Netzwerkverwaltung Stunden pro Monat</h4>
              <span className="font-bold text-xl">{networkHours}</span>
            </div>
            <Slider
              value={[networkHours]}
              min={1}
              max={10}
              step={0.5}
              onValueChange={(value) => setNetworkHours(value[0])}
              className="my-4"
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>1</span>
              <span>5</span>
              <span>10</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              <Info className="h-3 w-3 inline mr-1" />
              Jede weitere Stunde über das gebuchte Kontingent hinaus wird mit {formatPrice(80, showVAT)}€/Stunde
              berechnet.
            </p>
          </div>
        )}

        {selectedServices.includes("antivirus") && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-lg font-medium">Anzahl der Geräte für Antivirus-Schutz</h4>
              <span className="font-bold text-xl">{deviceCount}</span>
            </div>
            <Slider
              value={[deviceCount]}
              min={1}
              max={20}
              step={1}
              onValueChange={(value) => setDeviceCount(value[0])}
              className="my-4"
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>1</span>
              <span>10</span>
              <span>20</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              <Info className="h-3 w-3 inline mr-1" />
              Geräte umfassen: PC, Laptop, Server und Mobilgeräte
            </p>
          </div>
        )}

        {selectedServices.includes("software-management") && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-lg font-medium">Anzahl der PCs für Software-Verwaltung</h4>
              <span className="font-bold text-xl">{softwareManagementDeviceCount}</span>
            </div>
            <Slider
              value={[softwareManagementDeviceCount]}
              min={1}
              max={20}
              step={1}
              onValueChange={(value) => setSoftwareManagementDeviceCount(value[0])}
              className="my-4"
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>1</span>
              <span>10</span>
              <span>20</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              <Info className="h-3 w-3 inline mr-1" />
              Beinhaltet Ferninstallation, automatische Updates und Deinstallation von Programmen
            </p>
          </div>
        )}

        {/* Zusatzoptionen */}
        <div className="mb-8">
          <h4 className="text-lg font-medium mb-4">Zusatzoptionen</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addons.map((addon) => (
              <div
                key={addon.id}
                onClick={() => toggleAddon(addon.id)}
                className={cn(
                  "p-4 border rounded-lg cursor-pointer transition-all",
                  selectedAddons.includes(addon.id)
                    ? "border-primary bg-primary/5"
                    : "border-gray-200 hover:border-primary/50",
                )}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center">
                      <h5 className="font-medium">{addon.name}</h5>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="h-4 w-4 ml-2 text-gray-400" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{addon.tooltip}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <p className="text-sm text-gray-500">{addon.description}</p>
                  </div>
                  <div
                    className={cn(
                      "w-5 h-5 rounded-full flex items-center justify-center",
                      selectedAddons.includes(addon.id) ? "bg-primary text-white" : "border border-gray-300",
                    )}
                  >
                    {selectedAddons.includes(addon.id) && <Check className="h-3 w-3" />}
                  </div>
                </div>
                <div className="mt-2 text-sm">
                  {addon.id === "onsite" ? (
                    <span>
                      <span className="font-medium">{formatPrice(addon.price, showVAT)}€</span> pro Einsatz +{" "}
                      {formatPrice(addon.kmPrice || 0, showVAT)}€/km Fahrtkosten
                    </span>
                  ) : (
                    <span>
                      <span className="font-medium">{formatPrice(addon.price, showVAT)}€</span> monatlich
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Zahlungsintervall */}
        <div className="mb-8">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <h4 className="font-medium">Jährliche Zahlung</h4>
              <p className="text-sm text-gray-500">Sparen Sie 10% mit jährlicher Zahlung</p>
            </div>
            <Switch checked={isAnnual} onCheckedChange={setIsAnnual} />
          </div>
        </div>

        {/* Preisgarantie */}
        <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800">
          <div className="flex items-start">
            <Shield className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-700 dark:text-blue-300">Preisgarantie</h4>
              <p className="text-sm text-blue-600 dark:text-blue-400">
                Wir garantieren Ihnen stabile Preise für die Laufzeit Ihres Vertrages. Bei Vertragsverlängerung werden
                Preisanpassungen mindestens 3 Monate im Voraus angekündigt.
              </p>
            </div>
          </div>
        </div>

        {/* Preisübersicht */}
        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg mb-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-lg font-medium">Geschätzter Preis</h4>
            <div className="text-right">
              <div className="text-3xl font-bold">{formatPrice(totalPrice, showVAT)}€</div>
              <div className="text-sm text-gray-500">
                {isAnnual ? "pro Jahr" : "pro Monat"} {showVAT ? "inkl. MwSt." : "zzgl. MwSt."}
              </div>
            </div>
          </div>

          <p className="text-sm text-gray-500 mb-4">
            Dies ist eine Schätzung basierend auf Ihren Angaben. Für ein genaues Angebot kontaktieren Sie uns bitte.
          </p>

          <p className="text-sm text-gray-500 mb-4">
            <Info className="h-3 w-3 inline mr-1" />
            Bitte beachten Sie: Jede weitere Arbeitsstunde über das gebuchte Kontingent hinaus wird mit{" "}
            {formatPrice(90, showVAT)}€/Stunde berechnet.
          </p>

          <SimpleAnimatedButton className="w-full" asChild>
            <a href={`/kontakt?${createContactParams()}`}>
              <Send className="mr-2 h-4 w-4" /> Individuelles Angebot anfordern
            </a>
          </SimpleAnimatedButton>
        </div>
      </div>
    </div>
  )
}
