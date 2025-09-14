"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { X, ChevronDown, ChevronUp, Shield, Check } from "lucide-react"
import type { CookieConsent, CookieCategory } from "@/types/cookie-consent"
import { cookieData } from "@/lib/cookie-data"
import {
  getCookieConsent,
  setCookieConsent,
  acceptAllCookies,
  rejectNonEssentialCookies,
} from "@/app/actions/cookie-consent"

export function CookieBanner() {
  const [isOpen, setIsOpen] = useState(false)
  const [showDetails, setShowDetails] = useState(false)
  const [consent, setConsent] = useState<CookieConsent>({
    essential: true,
    functional: false,
    analytics: false,
    marketing: false,
    timestamp: 0,
  })
  const [hasConsent, setHasConsent] = useState<boolean | null>(null)

  useEffect(() => {
    const checkConsent = async () => {
      const storedConsent = await getCookieConsent()
      if (storedConsent) {
        setConsent(storedConsent)
        setHasConsent(true)
      } else {
        setIsOpen(true)
        setHasConsent(false)
      }
    }

    checkConsent()
  }, [])

  const handleToggle = (category: CookieCategory) => {
    if (category === "essential") return // Essentielle Cookies können nicht deaktiviert werden

    setConsent((prev) => ({
      ...prev,
      [category]: !prev[category],
    }))
  }

  const handleSave = async () => {
    await setCookieConsent(consent)
    setIsOpen(false)
    setHasConsent(true)
  }

  const handleAcceptAll = async () => {
    await acceptAllCookies()
    setConsent({
      essential: true,
      functional: true,
      analytics: true,
      marketing: true,
      timestamp: Date.now(),
    })
    setIsOpen(false)
    setHasConsent(true)
  }

  const handleRejectNonEssential = async () => {
    await rejectNonEssentialCookies()
    setConsent({
      essential: true,
      functional: false,
      analytics: false,
      marketing: false,
      timestamp: Date.now(),
    })
    setIsOpen(false)
    setHasConsent(true)
  }

  const toggleCookieSettings = () => {
    setIsOpen(true)
  }

  if (hasConsent === null) {
    return null // Noch nicht geladen
  }

  // Cookie-Einstellungen sind über die Datenschutzseite zugänglich
  if (!isOpen && hasConsent) {
    return null
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 shadow-lg p-4 md:p-6 animate-slide-up">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-bold flex items-center">
            <Shield className="mr-2 h-5 w-5" />
            Cookie-Einstellungen
          </h2>
          {hasConsent && (
            <Button
              onClick={() => setIsOpen(false)}
              variant="ghost"
              size="icon"
              className="rounded-full"
              aria-label="Schließen"
            >
              <X className="h-5 w-5" />
            </Button>
          )}
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Wir verwenden Cookies, um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten. Essentielle
            Cookies sind für den Betrieb der Website erforderlich und können nicht deaktiviert werden. Alle anderen
            Cookies können Sie nach Belieben aktivieren oder deaktivieren.
          </p>

          <Button
            onClick={() => setShowDetails(!showDetails)}
            variant="ghost"
            className="text-sm flex items-center p-0 h-auto"
            aria-expanded={showDetails}
          >
            {showDetails ? (
              <>
                <ChevronUp className="mr-1 h-4 w-4" />
                Details ausblenden
              </>
            ) : (
              <>
                <ChevronDown className="mr-1 h-4 w-4" />
                Details anzeigen
              </>
            )}
          </Button>
        </div>

        {showDetails && (
          <div className="mb-6">
            <Tabs defaultValue="essential">
              <TabsList className="mb-4">
                <TabsTrigger value="essential">Essentiell</TabsTrigger>
                <TabsTrigger value="functional">Funktional</TabsTrigger>
                <TabsTrigger value="analytics">Analytisch</TabsTrigger>
                <TabsTrigger value="marketing">Marketing</TabsTrigger>
              </TabsList>

              {(["essential", "functional", "analytics", "marketing"] as CookieCategory[]).map((category) => (
                <TabsContent key={category} value={category} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{getCategoryTitle(category)}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{getCategoryDescription(category)}</p>
                    </div>
                    <Switch
                      id={`switch-${category}`}
                      checked={consent[category]}
                      onCheckedChange={() => handleToggle(category)}
                      disabled={category === "essential"}
                      aria-label={`${getCategoryTitle(category)} Cookies ${consent[category] ? "deaktivieren" : "aktivieren"}`}
                    />
                  </div>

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
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        )}

        <div className="flex flex-wrap gap-2 justify-end">
          {!hasConsent && (
            <Button onClick={handleRejectNonEssential} variant="outline" className="flex-1 sm:flex-none">
              Nur essentielle Cookies
            </Button>
          )}

          <Button onClick={handleSave} variant="outline" className="flex-1 sm:flex-none">
            Auswahl speichern
          </Button>

          <Button onClick={handleAcceptAll} className="flex-1 sm:flex-none">
            <Check className="mr-2 h-4 w-4" />
            Alle akzeptieren
          </Button>
        </div>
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
      return "Diese Cookies sind für den Betrieb der Website unbedingt erforderlich und können nicht deaktiviert werden."
    case "functional":
      return "Diese Cookies ermöglichen erweiterte Funktionen und Personalisierung."
    case "analytics":
      return "Diese Cookies helfen uns zu verstehen, wie Besucher mit unserer Website interagieren."
    case "marketing":
      return "Diese Cookies werden verwendet, um Besucher auf Websites zu verfolgen und relevante Anzeigen zu schalten."
  }
}
